import { buildSystemPrompt, retrieveChunks } from './_rag.js';

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function writeSSE(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function buildFallbackReply(chunks, mode) {
  if (!chunks.length) {
    return "Hi! I'm chloai — Chloe's notebook assistant. Add your `GEMINI_API_KEY` in `.env.local` to enable full Gemini-powered RAG answers!";
  }
  const primary = chunks[0];
  const lines = primary.text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 4)
    .join(' ');
  return `${lines}\n\n(Local ${mode.toUpperCase()} preview — add GEMINI_API_KEY in .env.local for full conversational Gemini answers.)`;
}

// Persist discovered/working model across Vite HMR reloads & warm serverless invocations
const getCachedModel = () => globalThis.__chloaiWorkingModel || null;
const setCachedModel = (m) => {
  globalThis.__chloaiWorkingModel = m;
};

async function discoverFlashModels(apiKey) {
  if (Array.isArray(globalThis.__chloaiDiscoveredModels) && globalThis.__chloaiDiscoveredModels.length) {
    return globalThis.__chloaiDiscoveredModels;
  }
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return [];
    const json = await res.json();
    const models = (json.models || []).filter((m) =>
      (m.supportedGenerationMethods || []).includes('generateContent')
    );
    const clean = models
      .map((m) => m.name.replace(/^models\//, ''))
      .filter((name) => /gemini/i.test(name) && !/embed|live|audio|image|tts|robotics|thinking|pro/i.test(name));

    // Fastest first: flash-lite -> flash -> rest
    const flashLite = clean.filter((n) => /flash-lite/i.test(n));
    const flash = clean.filter((n) => /flash/i.test(n) && !/flash-lite/i.test(n));
    const rest = clean.filter((n) => !/flash/i.test(n));
    const ordered = [...flashLite, ...flash, ...rest];
    globalThis.__chloaiDiscoveredModels = ordered;
    return ordered;
  } catch {
    return [];
  }
}

async function openGeminiStream({ apiKey, systemPrompt, geminiContents }) {
  const candidates = [
    process.env.GEMINI_CHAT_MODEL,
    getCachedModel(),
    'gemini-2.5-flash-lite',
    'gemini-2.5-flash',
    'gemini-2.0-flash-lite',
    'gemini-2.0-flash',
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash',
  ].filter((m, idx, arr) => Boolean(m) && arr.indexOf(m) === idx);

  const makePayload = (disableThinking) =>
    JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: geminiContents,
      generationConfig: {
        temperature: 0.45,
        maxOutputTokens: 380,
        ...(disableThinking ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
      },
    });

  const payloadFast = makePayload(true);
  const payloadPlain = makePayload(false);

  let lastUpstream = null;
  let lastNetworkErr = null;

  const tryModel = async (model) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;
    const t0 = Date.now();
    try {
      // Disable hidden thinking tokens for near-instant time-to-first-token
      let upstream = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payloadFast,
        signal: AbortSignal.timeout(12000),
      });

      // If this model doesn't support thinkingConfig (400), retry without it
      if (upstream.status === 400) {
        upstream = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payloadPlain,
          signal: AbortSignal.timeout(12000),
        });
      }

      if (upstream.ok && upstream.body) {
        setCachedModel(model);
        console.log(`[chloai] Streaming via "${model}" (${Date.now() - t0}ms to first byte)`);
        return upstream;
      }
      console.warn(`[chloai] Model "${model}" returned HTTP ${upstream.status}`);
      lastUpstream = upstream;
      return null;
    } catch (err) {
      console.warn(`[chloai] Network error on "${model}":`, err?.cause?.code || err?.message);
      lastNetworkErr = err;
      return null;
    }
  };

  // Retry across models on 404 (not found), 503 (overloaded), or 429 (rate-limited)
  const retryableStatuses = new Set([404, 429, 503]);

  for (const model of candidates) {
    const okStream = await tryModel(model);
    if (okStream) return okStream;
    if (lastUpstream && !retryableStatuses.has(lastUpstream.status)) {
      return lastUpstream;
    }
  }

  // Fallback: dynamically discover all available generateContent models on this API key
  const discovered = await discoverFlashModels(apiKey);
  for (const model of discovered) {
    if (candidates.includes(model)) continue;
    const okStream = await tryModel(model);
    if (okStream) return okStream;
    if (lastUpstream && !retryableStatuses.has(lastUpstream.status)) {
      return lastUpstream;
    }
  }

  if (!lastUpstream && lastNetworkErr) {
    throw new Error(
      `Could not reach Gemini API (${lastNetworkErr?.cause?.code || lastNetworkErr.message}). Check your internet connection and try again.`
    );
  }

  return lastUpstream;
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Invalid JSON body' }));
    return;
  }

  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const messages = rawMessages
    .filter((m) => m && typeof m.content === 'string' && m.content.trim())
    .slice(-10);

  const latestUser = [...messages].reverse().find((m) => m.role === 'user');
  if (!latestUser) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'No user message provided' }));
    return;
  }

  // Contextualize short follow-up queries with the previous user turn
  const userTurns = messages.filter((m) => m.role === 'user');
  const prevUser = userTurns.length >= 2 ? userTurns[userTurns.length - 2] : null;
  const retrievalQuery =
    latestUser.content.trim().length < 40 && prevUser
      ? `${prevUser.content} ${latestUser.content}`
      : latestUser.content;

  const apiKey = process.env.GEMINI_API_KEY;

  // Stream SSE response
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');

  try {
    const { chunks, sources, mode } = await retrieveChunks(retrievalQuery, {
      topK: 4,
      apiKey,
    });

    writeSSE(res, 'sources', { sources, mode });

    if (!apiKey) {
      const fallback = buildFallbackReply(chunks, mode);
      writeSSE(res, 'delta', { text: fallback });
      writeSSE(res, 'done', {});
      res.end();
      return;
    }

    const systemPrompt = buildSystemPrompt(chunks);
    const geminiContents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const upstream = await openGeminiStream({
      apiKey,
      systemPrompt,
      geminiContents,
    });

    if (!upstream || !upstream.ok || !upstream.body) {
      const errText = upstream ? await upstream.text().catch(() => '') : '';
      writeSSE(res, 'error', {
        message: `Gemini API error (${upstream?.status || 'network'}). Check GEMINI_API_KEY or quota.`,
        detail: errText.slice(0, 200),
      });
      res.end();
      return;
    }

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;

        try {
          const parsed = JSON.parse(payload);
          const parts = parsed.candidates?.[0]?.content?.parts || [];
          for (const part of parts) {
            if (part.text) {
              writeSSE(res, 'delta', { text: part.text });
            }
          }
        } catch {
          // Ignore partial/malformed SSE frames
        }
      }
    }

    writeSSE(res, 'done', {});
    res.end();
  } catch (err) {
    writeSSE(res, 'error', {
      message: err?.message || 'Something went wrong while asking chloai.',
    });
    res.end();
  }
}
