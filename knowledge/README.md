# chloai Knowledge Base

Drop any extra documents you want **chloai** to know about right into this folder:

- **PDF files** (e.g. `resume.pdf`, `fyp-report.pdf`, project posters)
- **Markdown or text files** (e.g. `fyp.md`, `faq.md`, `crochet-app.md`)

> Note: `README.md` is ignored by the indexer.

## How to re-index

Whenever you add/update files here — or edit `src/data/portfolio.js` or `../clamstank/index.html` — run:

```bash
npm run rag:index
```

This rebuilds `api/rag-index.json` with fresh chunks (and Gemini embeddings if `GEMINI_API_KEY` is set in `.env.local`).
