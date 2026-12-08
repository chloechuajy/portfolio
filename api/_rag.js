import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const INDEX_PATH = path.join(__dirname, 'rag-index.json');

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'to', 'of', 'in', 'on', 'at', 'for', 'with', 'about', 'by', 'from',
  'and', 'or', 'but', 'if', 'as', 'into', 'like', 'through', 'after',
  'me', 'my', 'i', 'you', 'your', 'she', 'her', 'hers', 'it', 'its',
  'tell', 'what', 'who', 'where', 'when', 'how', 'does', 'do', 'did',
  'can', 'could', 'would', 'should', 'has', 'have', 'had', 'this', 'that',
]);

const SYNONYMS = {
  fyp: ['final', 'year', 'project', 'frogless', 'crochet', 'amigurumi', 'flutter', 'supabase'],
  frogless: ['fyp', 'crochet', 'app', 'amigurumi', 'flutter', 'supabase', 'stitches'],
  intern: ['internship', 'vector', 'infotech', 'work', 'experience'],
  internship: ['intern', 'vector', 'infotech', 'work', 'experience'],
  crochet: ['clamstank', 'frogless', 'yarn', 'craft', 'plushies', 'rebrand', 'amigurumi'],
  stack: ['skills', 'tech', 'programming', 'tools'],
  music: ['songs', 'playlist', 'repeat', 'fav'],
  contact: ['email', 'github', 'instagram', 'reach', 'hire'],
  resume: ['cv', 'experience', 'education', 'skills'],
};

let cachedIndex = null;
let cachedMtime = 0;

export async function loadRagIndex() {
  const stat = await fs.stat(INDEX_PATH);
  if (cachedIndex && stat.mtimeMs === cachedMtime) {
    return cachedIndex;
  }
  const raw = await fs.readFile(INDEX_PATH, 'utf8');
  const parsed = JSON.parse(raw);

  // Precompute token frequencies for fast BM25
  const docFreq = new Map();
  let totalLen = 0;

  for (const chunk of parsed.chunks) {
    const tokens = tokenize(`${chunk.title} ${chunk.source} ${chunk.text}`);
    chunk._len = tokens.length;
    totalLen += tokens.length;
    const tf = new Map();
    for (const t of tokens) {
      tf.set(t, (tf.get(t) || 0) + 1);
    }
    chunk._tf = tf;
    for (const t of tf.keys()) {
      docFreq.set(t, (docFreq.get(t) || 0) + 1);
    }
  }

  parsed._docFreq = docFreq;
  parsed._avgLen = parsed.chunks.length ? totalLen / parsed.chunks.length : 1;
  cachedIndex = parsed;
  cachedMtime = stat.mtimeMs;
  return parsed;
}

export function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9@+#]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

function expandQueryTokens(tokens) {
  const expanded = [...tokens];
  for (const t of tokens) {
    const extras = SYNONYMS[t];
    if (extras) {
      for (const e of extras) {
        if (!expanded.includes(e)) expanded.push(e);
      }
    }
  }
  return expanded;
}

function scoreBM25(queryTokens, index) {
  const N = index.chunks.length || 1;
  const avgLen = index._avgLen || 1;
  const k1 = 1.5;
  const b = 0.75;

  return index.chunks.map((chunk) => {
    let score = 0;
    for (const term of queryTokens) {
      const tf = chunk._tf.get(term) || 0;
      if (!tf) continue;
      const df = index._docFreq.get(term) || 0;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      const denom = tf + k1 * (1 - b + b * (chunk._len / avgLen));
      score += idf * ((tf * (k1 + 1)) / denom);
    }
    return score;
  });
}

function cosineSimilarity(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom ? dot / denom : 0;
}

async function embedQuery(query, model, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    model: `models/${model}`,
    content: { parts: [{ text: query }] },
    taskType: 'RETRIEVAL_QUERY',
    ...(model === 'gemini-embedding-001' ? { outputDimensionality: 768 } : {}),
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.embedding?.values || null;
}

function normalizeScores(arr) {
  const max = Math.max(...arr, 0);
  if (max <= 0) return arr.map(() => 0);
  return arr.map((v) => Math.max(0, v) / max);
}

/**
 * Hybrid retrieval: Gemini embeddings (cosine) + BM25 lexical boost.
 */
export async function retrieveChunks(query, { topK = 5, apiKey } = {}) {
  const index = await loadRagIndex();
  const baseTokens = tokenize(query);
  const queryTokens = expandQueryTokens(baseTokens);

  const bm25Raw = scoreBM25(queryTokens, index);
  const bm25Norm = normalizeScores(bm25Raw);

  let vectorNorm = null;
  const hasEmbeddings =
    Boolean(index.embeddingModel) &&
    Boolean(apiKey) &&
    index.chunks.some((c) => Array.isArray(c.embedding));

  if (hasEmbeddings) {
    try {
      const qVec = await embedQuery(query, index.embeddingModel, apiKey);
      if (qVec) {
        const rawSims = index.chunks.map((c) => cosineSimilarity(qVec, c.embedding));
        vectorNorm = normalizeScores(rawSims);
      }
    } catch {
      // Fall back to BM25 silently
    }
  }

  const scored = index.chunks.map((chunk, i) => {
    const score = vectorNorm
      ? 0.7 * vectorNorm[i] + 0.3 * bm25Norm[i]
      : bm25Norm[i];
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // Pick topK with non-zero relevance, or fallback to top 3 (including profile)
  let top = scored.filter((item) => item.score > 0.05).slice(0, topK);
  if (top.length === 0) {
    top = scored.slice(0, Math.min(3, scored.length));
  }

  const chunks = top.map((item) => ({
    id: item.chunk.id,
    source: item.chunk.source,
    category: item.chunk.category,
    title: item.chunk.title,
    text: item.chunk.text,
    score: Math.round(item.score * 100) / 100,
  }));

  // Deduplicated source badges for UI
  const seen = new Set();
  const sources = [];
  for (const c of chunks) {
    if (!seen.has(c.source)) {
      seen.add(c.source);
      sources.push({ source: c.source, category: c.category });
    }
  }

  return {
    chunks,
    sources,
    mode: vectorNorm ? 'hybrid' : 'bm25',
  };
}

export function buildSystemPrompt(chunks) {
  const contextBlock = chunks
    .map(
      (c, i) =>
        `[Source ${i + 1}: ${c.source} — ${c.title}]\n${c.text}`
    )
    .join('\n\n---\n\n');

  return `You are chloai (Chloe AI), a warm, concise, and helpful notebook assistant living inside Chloe Chua's personal portfolio website.

Guidelines:
- Answer questions about Chloe (her projects, internship, education, skills, ClamsTank crochet brand, favorite songs, and contact details) using ONLY the retrieved knowledge snippets below.
- Keep answers friendly, crisp, and natural (typically 2–4 sentences or short bullet points). Match the cozy, thoughtful vibe of Chloe's notebook portfolio without being overly cheesy.
- Refer to Chloe in the third person ("Chloe built...", "She worked on...").
- If the retrieved context does not contain the answer, be honest! Say you don't have that detail in Chloe's notebook yet, and suggest emailing her at chloeechuajy@gmail.com or checking another tab. Never invent facts, dates, metrics, or projects.
- Do not mention "retrieved context", "chunks", or "RAG" unless the user specifically asks how chloai works.

Retrieved Notebook Knowledge:
${contextBlock}`;
}
