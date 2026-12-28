# Sandbox Portfolio

An interactive engineering portfolio built with **Next.js (App Router, JavaScript)**, combining a **Single Source of Truth** project catalog, a **Live Sandbox Canvas**, a **health check endpoint**, and a **guarded "Ask My Codebase" AI drawer**—without requiring a database for the MVP.

> Deployment Note: Live URL will be added here once deployed to Vercel.

## Architecture & Key Components

- **Single Source of Truth (`src/data/portfolio.js`):** Centralizes profile details and case studies (_Problem → Constraint → Outcome → What to improve next_) so both the UI and API stay consistent.
- **Architecture Decision Record (`docs/adr-001.md`):** Documents why JavaScript, App Router, and non-DB/non-vector-DB choices were made for the MVP and when to scale.
- **Health Check Endpoint (`src/app/api/ping/route.js`):** Returns service status, timestamp, `cache-control: no-store`, and `x-response-time` latency telemetry.
- **Guarded Q&A Endpoint (`src/app/api/ask/route.js`):** Uses context helpers (`src/lib/askContext.js`), rate limiting (`src/lib/rateLimit.js`), input guards, latency headers, and deterministic fallback responses if external LLM calls are unavailable.
- **Live Sandbox (`src/components/sandboxes/RateLimiterDemo.jsx`):** Token-bucket rate limiter simulator (`src/lib/tokenBucket.js`) showing burst tests, refill ticks, and `200` vs `429` behavior.
- **Portfolio Shell & AI Drawer (`src/app/page.js`, `src/components/AskCodebaseDrawer.js`):** Responsive layout combining profile info, case studies, sandbox controls, and an interactive drawer.

## Folder Structure

```text
my-portfolio/
├── docs/
│   └── adr-001.md
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ask/route.js
│   │   │   └── ping/route.js
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   ├── AskCodebaseDrawer.js
│   │   └── sandboxes/
│   │       └── RateLimiterDemo.jsx
│   ├── data/
│   │   └── portfolio.js
│   └── lib/
│       ├── askContext.js
│       ├── rateLimit.js
│       └── tokenBucket.js
└── package.json

---

## Local Setup and Verification

npm install
npm run dev

Open http://localhost:3000 to inspect the UI, sandbox, and drawer.

Open http://localhost:3000/api/ping to verify health status and headers.

Run npm run build before pushing major changes.


## Git Workflow

Check changes: git status

Stage files: git add . (verify .env.local or secrets are not included)

Commit changes: git commit -m "docs: update README"

Push to GitHub: git push origin main

Continuous deployment: Once connected to Vercel, pushes to main trigger deployments automatically.


## Known Limitations and Future Improvements

No Database (MVP): Content is code-driven; add a DB only if persistent guestbooks, analytics, or user accounts are needed.

Serverless Rate Limiting: In-memory rate limits can reset across cold starts or instances; move to Redis/Upstash for strict distributed enforcement.

Scoped AI Answers: /api/ask is grounded in portfolio context and fallback logic rather than full-repo indexing.

Tooling Note: JavaScript MVP builds cleanly with next build; revisit ESLint/TypeScript tooling if stricter CI checks are added later.
```
