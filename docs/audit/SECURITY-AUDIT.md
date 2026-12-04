# Security Audit (`docs/audit/SECURITY-AUDIT.md`)

**Date:** 2026-12-04

| Area | Finding & Control | Status |
| :--- | :--- | :--- |
| **Client-Side Secrets** | No API keys stored in `src/` or `public/`. `.env*` ignored via `.gitignore` (`.env.example` contains placeholders only). | Verified |
| **API Input & Body Limits** | Added `express.json({ limit: "64kb" })`, `app.disable("x-powered-by")`, and Zod validation on `POST /api/v1/capacity-evaluation`. | Hardened |
| **Security Headers** | Express sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`. | Hardened |
| **XSS & Import Safety** | `generatePrintableHTMLReport` escapes HTML; `importScenarioFromJSON` enforces 512 KB cap; `sanitizeAdvisorInput` strips scripts/prompt injection patterns. | Verified (`test:readiness`) |
| **Crawler Boundaries** | `public/robots.txt` disallows `/api/` and utility routes (`robots.txt` is advisory; no private DB/auth endpoints exist). | Updated |
