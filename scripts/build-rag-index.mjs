#!/usr/bin/env node
/**
 * chloai RAG Ingestion & Indexing Script
 *
 * Completely rebuilds api/rag-index.json from scratch using:
 *   1. src/data/portfolio.js (profile, work log, projects + full case studies, experience, education, skills, extras)
 *   2. src/components/CaseStudyView.jsx (editorial case studies: NTU STARS, clamstank, mushmellow)
 *   3. knowledge/*.{pdf,md,txt} (PDF resume, FYP notes, custom Q&A; ignores README.md)
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const KNOWLEDGE_DIR = path.join(ROOT, 'knowledge');
const CASE_STUDY_JSX = path.join(ROOT, 'src', 'components', 'CaseStudyView.jsx');
const OUTPUT_FILE = path.join(ROOT, 'api', 'rag-index.json');

// ---------------------------------------------------------------------------
// Load .env.local / .env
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

function cleanHighlightMarkup(str) {
  return String(str || '').replace(/==([^=]+)==/g, '$1');
}

// ---------------------------------------------------------------------------
// Text chunking (paragraph/sentence aware with overlap)
// ---------------------------------------------------------------------------
function chunkText(text, { maxChars = 750, overlap = 120 } = {}) {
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
  const portfolioUrl = `${pathToFileURL(path.join(ROOT, 'src', 'data', 'portfolio.js')).href}?t=${Date.now()}`;
  const data = await import(portfolioUrl);
  const chunks = [];

  const {
    PROFILE,
    PROJECTS = [],
    WORK_ENTRIES = [],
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
        `Contact: Email ${PROFILE.email}, GitHub ${PROFILE.github}, LinkedIn ${PROFILE.linkedin}, Instagram ${PROFILE.instagram}`,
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

  // Work Log (detailed internship/role entries)
  for (const work of WORK_ENTRIES) {
    if (work.comingSoon) continue;
    const text = [
      `Role: ${work.role} at ${work.company} (${work.period}, ${work.category})`,
      `Summary: ${cleanHighlightMarkup(work.summary)}`,
      'Highlights:',
      ...(work.highlights || []).map((h) => `- ${cleanHighlightMarkup(h)}`),
      work.tags?.length ? `Tech & Areas: ${work.tags.join(', ')}` : '',
      work.takeaway ? `Takeaway: ${work.takeaway}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    chunks.push({
      id: `portfolio-work-${work.id}`,
      source: `Experience · ${work.company}`,
      category: 'Experience',
      title: `${work.role} at ${work.company}`,
      text,
    });
  }

  // Experience list (skip duplicates already covered in WORK_ENTRIES if same company prefix)
  const workCompanies = new Set(
    WORK_ENTRIES.filter((w) => !w.comingSoon).map((w) =>
      w.company.toLowerCase().replace(/[^a-z0-9]/g, '')
    )
  );
  for (let i = 0; i < EXPERIENCE.length; i++) {
    const exp = EXPERIENCE[i];
    const norm = exp.company.toLowerCase().replace(/[^a-z0-9]/g, '');
    const isOverlap = [...workCompanies].some((wc) => norm.includes(wc) || wc.includes(norm));
    chunks.push({
      id: `portfolio-exp-${i}`,
      source: `Experience · ${exp.company}`,
      category: 'Experience',
      title: `${exp.role} at ${exp.company}${isOverlap ? ' (Details)' : ''}`,
      text: [
        `Role: ${exp.role} at ${exp.company} (${exp.period})`,
        'Key contributions & responsibilities:',
        ...(exp.bullets || []).map((b) => `- ${b}`),
      ].join('\n'),
    });
  }

  // Projects + full embedded case studies
  for (const proj of PROJECTS) {
    if (proj.status === 'Template') continue;

    const overviewText = [
      `Project: ${proj.title} (${proj.subtitle})`,
      `Category: ${proj.category} | Period: ${proj.period} | Role: ${proj.role} | Status: ${proj.status}`,
      `Summary: ${proj.summary}`,
      'Highlights:',
      ...(proj.highlights || []).map((h) => `- ${h}`),
      `Tech & Tags: ${(proj.tags || []).join(', ')}`,
      proj.links?.length
        ? `Links: ${proj.links.map((l) => `${l.label} (${l.url})`).join(', ')}`
        : '',
      proj.note ? `Personal note: ${proj.note}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    chunks.push({
      id: `portfolio-project-${proj.id}`,
      source: `Project · ${proj.title}`,
      category: 'Project',
      title: `${proj.title} — ${proj.subtitle}`,
      text: overviewText,
    });

    const cs = proj.caseStudy;
    if (cs && (cs.problem || cs.myRoleSummary || cs.contributions?.length || cs.challenges)) {
      const csText = [
        `${proj.title} — Detailed Case Study`,
        cs.team ? `Team: ${cs.team}` : '',
        cs.problem ? `Problem: ${cs.problem}` : '',
        cs.myRoleSummary ? `Chloe's Role: ${cs.myRoleSummary}` : '',
        cs.contributions?.length
          ? `Contributions:\n${cs.contributions.map((c) => `- ${c.title}: ${c.detail}`).join('\n')}`
          : '',
        cs.challenges ? `Challenges & Learnings: ${cs.challenges}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');

      const csPieces = chunkText(csText, { maxChars: 800, overlap: 120 });
      csPieces.forEach((piece, idx) => {
        chunks.push({
          id: `portfolio-project-${proj.id}-cs-${idx}`,
          source: `Case Study · ${proj.title}`,
          category: 'Case Study',
          title: `${proj.title} Case Study (Part ${idx + 1})`,
          text: piece,
        });
      });
    }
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
// Source 2: Editorial case studies inside src/components/CaseStudyView.jsx
// ---------------------------------------------------------------------------
function stripJsxToText(jsx) {
  return jsx
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/<\/(p|div|h1|h2|h3|li|section|figcaption|blockquote|cite)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;|&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function extractCaseStudyJsxChunks() {
  const chunks = [];
  let src = '';
  try {
    src = await fs.readFile(CASE_STUDY_JSX, 'utf8');
  } catch {
    return chunks;
  }

  const layouts = [
    {
      key: 'ntu-stars',
      marker: "project.caseStudy?.layout === 'ntu-stars'",
      nextMarker: "project.caseStudy?.layout === 'clamstank'",
      source: 'Case Study · NTU STARS',
      prefix: 'NTU STARS Course Registration UX Redesign (DV2008) Case Study:\n',
    },
    {
      key: 'clamstank',
      marker: "project.caseStudy?.layout === 'clamstank'",
      nextMarker: "project.caseStudy?.layout === 'mushmellow'",
      source: 'Case Study · clamstank',
      prefix: 'clamstank (@clamstank) Crochet Account Rebrand Case Study:\n',
    },
    {
      key: 'mushmellow',
      marker: "project.caseStudy?.layout === 'mushmellow'",
      nextMarker: '{/* Section: TL;DR */}',
      source: 'Case Study · mushmellow',
      prefix: 'mushmellow 3D Clock Product Design (IKEA TJINGA Redesign) Case Study:\n',
    },
  ];

  for (const layout of layouts) {
    const start = src.indexOf(layout.marker);
    const end = src.indexOf(layout.nextMarker, start + 1);
    if (start === -1 || end === -1) continue;

    const block = src.slice(start + layout.marker.length, end);
    const cleaned = stripJsxToText(block);
    const pieces = chunkText(cleaned, { maxChars: 750, overlap: 100 });

    pieces.forEach((piece, idx) => {
      chunks.push({
        id: `editorial-${layout.key}-${idx}`,
        source: layout.source,
        category: 'Case Study',
        title: `${layout.source} (Part ${idx + 1})`,
        text: `${layout.prefix}${piece}`,
      });
    });
  }

  return chunks;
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

  const [portfolioChunks, editorialChunks, docChunks] = await Promise.all([
    extractPortfolioChunks(),
    extractCaseStudyJsxChunks(),
    extractKnowledgeFiles(),
  ]);

  const allChunks = [...portfolioChunks, ...editorialChunks, ...docChunks];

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
        chunk.embedding = result.embeddings[i].map((v) => Math.round(v * 1e5) / 1e5);
      });
      console.log(`[rag:index] Embedded ${allChunks.length} chunks using ${embeddingModel}.`);
    } catch (err) {
      console.warn(`[rag:index] Embedding API skipped (${err.message}). Falling back to BM25 index.`);
    }
  } else {
    console.log(
      '[rag:index] GEMINI_API_KEY not set — building BM25 index without vector embeddings.'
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
    `[rag:index] Wrote ${allChunks.length} chunks (${portfolioChunks.length} portfolio, ${editorialChunks.length} editorial case studies, ${docChunks.length} knowledge docs) -> api/rag-index.json`
  );
}

main().catch((err) => {
  console.error('[rag:index] Failed:', err);
  process.exit(1);
});
