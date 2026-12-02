#!/usr/bin/env node
/**
 * chloai RAG Ingestion & Indexing Script
 *
 * Indexes:
 *   1. src/data/portfolio.js (profile, projects, experience, education, skills, extras)
 *   2. ../clamstank/index.html (ClamsTank crochet rebrand case study, if present)
 *   3. knowledge/*.{pdf,md,txt} (PDF resume, FYP notes, custom Q&A; ignores README.md)
 *
 * Outputs:
 *   api/rag-index.json (chunks + optional Gemini embeddings)
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const KNOWLEDGE_DIR = path.join(ROOT, 'knowledge');
const CLAMSTANK_HTML = path.resolve(ROOT, '..', 'clamstank', 'index.html');
const OUTPUT_FILE = path.join(ROOT, 'api', 'rag-index.json');

// ---------------------------------------------------------------------------
// Load .env.local / .env (no external dotenv dependency needed)
// ---------------------------------------------------------------------------
async function loadEnvFiles() {
  for (const filename of ['.env.local', '.env']) {
    const filePath = path.join(ROOT, filename);
    try {
      const content = await fs.readFile(filePath, 'utf8');
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const eqIdx = line.indexOf('=');
        if (eqIdx === -1) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!(key in process.env)) {
          process.env[key] = val;
        }
      }
    } catch {
      // File doesn't exist — fine
    }
  }
}

// ---------------------------------------------------------------------------
// Text chunking (paragraph/sentence aware with overlap)
// ---------------------------------------------------------------------------
function chunkText(text, { maxChars = 700, overlap = 120 } = {}) {
  const cleaned = text.replace(/\r\n/g, '\n').replace(/[ \t]+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  const paragraphs = cleaned.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const chunks = [];
  let current = '';

  const flushCurrent = () => {
    if (current.trim()) chunks.push(current.trim());
    current = '';
  };

  for (const para of paragraphs) {
    if ((current ? current.length + 2 : 0) + para.length <= maxChars) {
      current = current ? `${current}\n\n${para}` : para;
      continue;
    }

    if (current) {
      const tail = current.slice(-overlap);
      flushCurrent();
      current = tail;
    }

    if (para.length <= maxChars) {
      current = current ? `${current}\n\n${para}` : para;
    } else {
      // Split long paragraph by sentences
      const sentences = para.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [para];
      for (const sentence of sentences) {
        const s = sentence.trim();
        if (!s) continue;
        if (current.length + s.length + 1 <= maxChars) {
          current = current ? `${current} ${s}` : s;
        } else {
          if (current) {
            const tail = current.slice(-overlap);
            flushCurrent();
            current = tail ? `${tail} ${s}` : s;
          } else {
            // Hard split extremely long sentence
            for (let i = 0; i < s.length; i += maxChars - overlap) {
              chunks.push(s.slice(i, i + maxChars).trim());
            }
          }
        }
      }
    }
  }
  flushCurrent();
  return chunks;
}

// ---------------------------------------------------------------------------
// Source 1: src/data/portfolio.js
// ---------------------------------------------------------------------------
async function extractPortfolioChunks() {
  const portfolioUrl = pathToFileURL(path.join(ROOT, 'src', 'data', 'portfolio.js')).href;
  const data = await import(portfolioUrl);
  const chunks = [];

  const {
    PROFILE,
    PROJECTS = [],
    EDUCATION = [],
    EXPERIENCE = [],
    COMMUNITY = [],
    CERTIFICATIONS = [],
    SKILL_GROUPS = [],
    WIP_PROJECTS = [],
    FAV_SONGS = [],
    NOTE_CARDS = [],
    ABOUT_PHOTO,
  } = data;

  if (PROFILE) {
    const facts = (PROFILE.quickFacts || [])
      .map((f) => `- ${f.label}: ${f.value}`)
      .join('\n');
    chunks.push({
      id: 'portfolio-profile',
      source: 'About Chloe',
      category: 'Profile',
      title: `${PROFILE.name} — Bio & Contact`,
      text: [
        `Name: ${PROFILE.name} (handle: ${PROFILE.handle})`,
        `Tagline: ${PROFILE.tagline}`,
        `Role: ${PROFILE.role} at ${PROFILE.school} (${PROFILE.location})`,
        `Contact: Email ${PROFILE.email}, GitHub ${PROFILE.github}, Instagram ${PROFILE.instagram}`,
        '',
        ...(PROFILE.bio || []),
        '',
        'Quick Facts:',
        facts,
      ].join('\n'),
    });
  }

  if (EDUCATION.length || CERTIFICATIONS.length) {
    const eduText = EDUCATION.map(
      (e) => `${e.degree} at ${e.school} (${e.period}). ${e.details}`
    ).join('\n');
    const certText = CERTIFICATIONS.length
      ? `Certifications: ${CERTIFICATIONS.join(', ')}.`
      : '';
    chunks.push({
      id: 'portfolio-education',
      source: 'Education & Certs',
      category: 'Education',
      title: 'Education & Certifications',
      text: [eduText, certText].filter(Boolean).join('\n\n'),
    });
  }

  for (let i = 0; i < EXPERIENCE.length; i++) {
    const exp = EXPERIENCE[i];
    chunks.push({
      id: `portfolio-exp-${i}`,
      source: `Experience · ${exp.company}`,
      category: 'Experience',
      title: `${exp.role} at ${exp.company}`,
      text: [
        `Role: ${exp.role} at ${exp.company} (${exp.period})`,
        'Key contributions & responsibilities:',
        ...(exp.bullets || []).map((b) => `- ${b}`),
      ].join('\n'),
    });
  }

  for (const proj of PROJECTS) {
    if (proj.status === 'Template') continue;
    chunks.push({
      id: `portfolio-project-${proj.id}`,
      source: `Project · ${proj.title}`,
      category: 'Project',
      title: `${proj.title} — ${proj.subtitle}`,
      text: [
        `Project: ${proj.title} (${proj.subtitle})`,
        `Category: ${proj.category} | Period: ${proj.period} | Role: ${proj.role} | Status: ${proj.status}`,
        `Summary: ${proj.summary}`,
        'Highlights:',
        ...(proj.highlights || []).map((h) => `- ${h}`),
        `Tech & Tags: ${(proj.tags || []).join(', ')}`,
        proj.note ? `Personal note: ${proj.note}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    });
  }

  if (SKILL_GROUPS.length) {
    chunks.push({
      id: 'portfolio-skills',
      source: 'Skills & Stack',
      category: 'Skills',
      title: 'Technical & Design Skills',
      text: [
        "Chloe's skills and tools:",
        ...SKILL_GROUPS.map((g) => `- ${g.label}: ${g.items.join(', ')}`),
      ].join('\n'),
    });
  }

  if (COMMUNITY.length) {
    chunks.push({
      id: 'portfolio-community',
      source: 'Community',
      category: 'Community',
      title: 'Community & Service Learning',
      text: COMMUNITY.map((c) => `${c.title} (${c.period}): ${c.summary}`).join('\n\n'),
    });
  }

  if (WIP_PROJECTS.length || NOTE_CARDS.length || ABOUT_PHOTO) {
    const notesText = NOTE_CARDS.map(
      (n) => `${n.filename}:\n${n.lines.map((l) => `- ${l}`).join('\n')}`
    ).join('\n\n');
    const wipText = WIP_PROJECTS.map(
      (w) => `- ${w.title} (${w.category}, ${w.status}, ${w.progress}%): ${w.note}`
    ).join('\n');
    chunks.push({
      id: 'portfolio-currently',
      source: 'Currently & WIP',
      category: 'Extras',
      title: "What Chloe's Currently Working On",
      text: [
        notesText,
        wipText ? `Work-in-progress tracker:\n${wipText}` : '',
        ABOUT_PHOTO?.caption ? `Photo memory: ${ABOUT_PHOTO.caption}` : '',
      ]
        .filter(Boolean)
        .join('\n\n'),
    });
  }

  if (FAV_SONGS.length) {
    chunks.push({
      id: 'portfolio-songs',
      source: 'Fav Songs',
      category: 'Extras',
      title: "Chloe's Favorite Songs on Repeat",
      text: [
        "Chloe's favorite songs on repeat:",
        ...FAV_SONGS.map(
          (s) => `- "${s.title}" by ${s.artist} (${s.mood}): ${s.note}`
        ),
      ].join('\n'),
    });
  }

  return chunks;
}

// ---------------------------------------------------------------------------
// Source 2: ../clamstank/index.html
// ---------------------------------------------------------------------------
function stripHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|h1|h2|h3|li|section|figcaption)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function extractClamstankChunks() {
  try {
    const html = await fs.readFile(CLAMSTANK_HTML, 'utf8');
    const mainMatch = html.match(/<main>([\s\S]*?)<\/main>/i);
    const body = mainMatch ? mainMatch[1] : html;
    const sections = [...body.matchAll(/<section[^>]*>([\s\S]*?)<\/section>/gi)];

    const rawSections = sections
      .map((m) => stripHtml(m[1]))
      .filter((t) => t.length > 40);

    const fullText = rawSections.join('\n\n');
    const pieces = chunkText(fullText, { maxChars: 700, overlap: 100 });

    return pieces.map((text, idx) => ({
      id: `clamstank-${idx}`,
      source: 'ClamsTank Case Study',
      category: 'Case Study',
      title: `ClamsTank Crochet Rebrand (Part ${idx + 1})`,
      text: `ClamsTank (@clamstank) crochet brand rebrand case study:\n${text}`,
    }));
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Source 3: knowledge/*.{pdf,md,txt}
// ---------------------------------------------------------------------------
async function extractPdfText(filePath) {
  try {
    const { extractText, getDocumentProxy } = await import('unpdf');
    const buffer = await fs.readFile(filePath);
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const { text } = await extractText(pdf, { mergePages: true });
    return text || '';
  } catch (err) {
    console.warn(
      `[rag:index] Skipping PDF "${path.basename(filePath)}" — install "unpdf" (npm i -D unpdf) to index PDFs. (${err.message})`
    );
    return '';
  }
}

async function extractKnowledgeFiles() {
  const chunks = [];
  let entries = [];
  try {
    entries = await fs.readdir(KNOWLEDGE_DIR, { withFileTypes: true });
  } catch {
    return chunks;
  }

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (entry.name.toLowerCase() === 'readme.md') continue;

    const ext = path.extname(entry.name).toLowerCase();
    const filePath = path.join(KNOWLEDGE_DIR, entry.name);
    const baseLabel = path.basename(entry.name, ext).replace(/[-_]+/g, ' ');

    let text = '';
    if (ext === '.pdf') {
      text = await extractPdfText(filePath);
    } else if (ext === '.md' || ext === '.txt') {
      text = await fs.readFile(filePath, 'utf8');
    } else {
      continue;
    }

    const pieces = chunkText(text, { maxChars: 750, overlap: 120 });
    pieces.forEach((piece, idx) => {
      chunks.push({
        id: `doc-${entry.name.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${idx}`,
        source: ext === '.pdf' ? `PDF · ${baseLabel}` : `Note · ${baseLabel}`,
        category: ext === '.pdf' ? 'Document' : 'Note',
        title: `${baseLabel} (Chunk ${idx + 1})`,
        text: piece,
      });
    });
  }

  return chunks;
}

// ---------------------------------------------------------------------------
// Gemini Embeddings (batch with graceful fallback)
// ---------------------------------------------------------------------------
async function embedTexts(texts, apiKey) {
  const models = ['gemini-embedding-001', 'text-embedding-004'];
  let lastError = null;

  for (const model of models) {
    try {
      const embeddings = [];
      // Batch in groups of 20
      const batchSize = 20;
      for (let i = 0; i < texts.length; i += batchSize) {
        const batch = texts.slice(i, i + batchSize);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:batchEmbedContents?key=${encodeURIComponent(apiKey)}`;
        const body = {
          requests: batch.map((text) => ({
            model: `models/${model}`,
            content: { parts: [{ text }] },
            taskType: 'RETRIEVAL_DOCUMENT',
            ...(model === 'gemini-embedding-001' ? { outputDimensionality: 768 } : {}),
          })),
        };
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`${model} HTTP ${res.status}: ${errText.slice(0, 200)}`);
        }
        const json = await res.json();
        for (const item of json.embeddings || []) {
          embeddings.push(item.values);
        }
      }
      return { model, embeddings };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error('Embedding failed');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  await loadEnvFiles();

  const [portfolioChunks, clamstankChunks, docChunks] = await Promise.all([
    extractPortfolioChunks(),
    extractClamstankChunks(),
    extractKnowledgeFiles(),
  ]);

  const allChunks = [...portfolioChunks, ...clamstankChunks, ...docChunks];

  let embeddingModel = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    console.log(`[rag:index] Generating Gemini embeddings for ${allChunks.length} chunks...`);
    try {
      const result = await embedTexts(
        allChunks.map((c) => `${c.title}\n${c.text}`),
        apiKey
      );
      embeddingModel = result.model;
      allChunks.forEach((chunk, i) => {
        // Round to 5 decimals to keep rag-index.json compact
        chunk.embedding = result.embeddings[i].map((v) => Math.round(v * 1e5) / 1e5);
      });
      console.log(`[rag:index] Embedded ${allChunks.length} chunks using ${embeddingModel}.`);
    } catch (err) {
      console.warn(`[rag:index] Embedding API skipped (${err.message}). Falling back to BM25 index.`);
    }
  } else {
    console.log(
      '[rag:index] GEMINI_API_KEY not set — building BM25 index without vector embeddings. Add GEMINI_API_KEY to .env.local and re-run "npm run rag:index" for hybrid vector + BM25 search.'
    );
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    embeddingModel,
    chunkCount: allChunks.length,
    chunks: allChunks,
  };

  await fs.mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
  await fs.writeFile(OUTPUT_FILE, JSON.stringify(payload, null, 2), 'utf8');

  console.log(
    `[rag:index] Wrote ${allChunks.length} chunks (${portfolioChunks.length} portfolio, ${clamstankChunks.length} clamstank, ${docChunks.length} knowledge docs) -> api/rag-index.json`
  );
}

main().catch((err) => {
  console.error('[rag:index] Failed:', err);
  process.exit(1);
});
