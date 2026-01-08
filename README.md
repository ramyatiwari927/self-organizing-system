# From Chaos to Clarity – A Self-Organizing Operational Intelligence System

Modern ops teams receive noisy, schema-less text from humans, machines, and vendors. This project turns that chaos into structured, queryable “Operational Signals” with a rule-based backend and an actionable, decision-first React dashboard.

## How I Interpreted the Brief
- Treat every incoming text as a Signal with derived metadata (category, severity, tags, source, confidence, timestamp).
- No ML/black-boxes: deterministic keyword/regex heuristics that never break on unknown input.
- System must be safe for messy text and resilient (input validation, guarded error handling).
- UI should surface decisions fast: stats, filters, charts, and previews with clear states (loading/error/empty).

## Data Model Rationale
Flexible Mongo schema keeps raw text plus derived fields:
- `rawText`: immutable audit of the input.
- `category`, `severity`, `source`: normalized for filtering/analytics.
- `tags`: lightweight keywords for faceted search.
- `confidence`: simple heuristic strength signal (0–1).
- `createdAt`: for time-based trends.

The schema is permissive to accommodate future enrichment (e.g., locations, assets) without migrations.

## Classification Heuristics (No AI)
- **Category:** keyword hit counts across `Issue`, `Incident`, `Log`, `Vendor`, `Quality`, `System`; best match wins, default `Incident`.
- **Severity:** tiered keyword lists (`High` → `Medium` → `Low`).
- **Source:** vendor/machine/human cues; fallback `Unknown`.
- **Tags:** whitespace-tokenized lowercase words, stripped of punctuation, minus stopwords, top 8 terms.
- **Confidence:** `0.4 + 0.15 * categoryHits + 0.03 * tagsCount`, capped at `1.0`.
- **Fallback:** even totally unknown text returns a valid payload with defaults so the API never breaks.

## Backend (Node + Express + MongoDB)
- `/api/signals` `POST`: validate `rawText`, classify via heuristics, persist raw + derived fields.
- `/api/signals` `GET`: list (newest first, limit 100) with optional `category`/`severity` filters.
- `/api/signals/analytics` `GET`: counts per category, severity distribution, daily trend.
- Health endpoint: `/health`.
- CORS enabled; JSON body limit 1MB; global error handler to avoid crashes.

### Backend Structure
```
server/
  src/
    app.js              # Express app + middleware
    server.js           # Entrypoint
    config/db.js        # Mongo connection
    models/Signal.js    # Flexible schema
    utils/classifier.js # Rule-based derivation
    controllers/        # Signal handlers + analytics
    routes/             # API routes
```

## Frontend (Vite + React + Tailwind + Recharts)
- Pages: **Dashboard**, **Submit Signal**, **Insights**.
- Features: stats cards, category pie chart, recent signals list, filters (category/severity), signal cards with severity color-coding, analytics bar/line/pie charts.
- UX polish: skeleton loaders, empty states, inline errors, responsive grid, consistent spacing/typography.
- API client respects `VITE_API_URL` for environment-based routing; defaults to `http://localhost:4000`.

### Frontend Structure
```
frontend/
  src/
    api/client.ts       # Fetch helpers
    components/         # Layout, cards, filters, skeletons
    pages/              # Dashboard, SubmitSignal, Analytics
    index.css           # Tailwind base + theming
    main.tsx            # Router + entry
```

## Running Locally
Requirements: Node 18+, MongoDB (local or remote).

1) **Backend**
```
cd server
npm install
npm run dev            # starts on PORT (default 4000)
```
Environment:
- `MONGO_URI` (e.g., `mongodb://localhost:27017/operational_signals`)
- `PORT` (default `4000`)

2) **Frontend**
```
cd frontend
npm install
VITE_API_URL=http://localhost:4000 npm run dev  # or set in .env.local
```
The Vite dev server will proxy calls directly to the backend URL you set.

## Deployment Notes
- **Backend (Render/Railway):** set `MONGO_URI` and `PORT`; run `npm install` then `npm start`. Ensure inbound CORS allows your frontend origin.
- **Frontend (Vercel/Netlify):** set `VITE_API_URL` to your deployed backend URL; run `npm run build` for static assets.
- Both sides are stateless; only MongoDB persists data.

## API Contract (summary)
- `POST /api/signals` `{ rawText }` → `{ message, data: Signal }`
- `GET /api/signals?category=&severity=` → `{ data: Signal[] }`
- `GET /api/signals/analytics` → `{ data: { categoryCounts, severityCounts, trends } }`

## Trade-offs
- Heuristics over ML: deterministic, debuggable, but less nuanced; confidence is a coarse signal.
- Cap list to 100 items server-side to keep dashboard fast; adjust if pagination is needed.
- CORS is open by default for ease; tighten origins when deploying.

## How to Extend
- Add regex patterns per domain (e.g., voltage ranges, asset IDs) inside `classifier.js`.
- Introduce pagination to `/api/signals`.
- Add authentication/roles for multi-tenant scenarios.
- Push analytics to a cache if volume grows.

## Testing Checklist
- Submit varied texts (vendor delays, system voltage drops, QA failures) and confirm category/severity matches expectations.
- Toggle category/severity filters and verify backend query params change results.
- Validate analytics charts update after new submissions.
- Confirm empty/error states by stopping backend or clearing DB.

