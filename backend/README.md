# Inventory Backend (Vercel)

API located at `/api/*` and connected to Airtable. A single function (`api/index.js`) + `vercel.json` that routes `/api/*` requests to it; the routes are defined in `src/index.js`.

```text
api/index.js        Vercel entry point
dev/server.js       Local server (same routes, without Vercel)
src/index.js        Router + CORS + error handling
src/routes/         One file per endpoint
src/lib/            Airtable, CORS, formulas, validation, adapter
test/               Vitest
```

## Local Setup

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in the required values.
3. Run `npm run dev` → [http://localhost:3000](http://localhost:3000).
4. Run `npm test`.

## CORS

`ALLOWED_ORIGINS` must contain the exact frontend origin (the one displayed in your browser's address bar: http/https + host + port). `localhost` and `127.0.0.1` are considered different origins.

Changing this variable in Vercel requires a new deployment (redeploy).
