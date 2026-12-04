# Security & Privacy Verification Report (`docs/verification/SECURITY-REPORT.md`)

**Date:** 2026-12-04

- **Secrets & Environment:** No API keys in `src/` or `public/`. `.env*` excluded via `.gitignore`; `.env.example` holds placeholders only.
- **Local-First Telemetry & Imports:** `parseTelemetryCSV`, `parseTelemetryJSON`, `analyzeSemanticModelMetadata`, and `evaluateGovernanceReadiness` run 100% in browser memory with zero network exfiltration.
- **XSS & Formula Injection Guards:**
  - `generatePrintableHTMLReport` escapes HTML/XSS characters (verified in `tests/readiness.test.ts`).
  - `generateScenarioReportCSV` prefixes cells starting with `=`, `+`, `-`, `@`, `\t`, `\r` with `'` to prevent CSV formula injection (verified in `tests/readiness.test.ts`).
  - `importScenarioFromJSON` enforces Zod `ScenarioSchema` and a `512 KB` payload ceiling.
- **Express vs. Static Deployment Boundary:**
  - `server.ts` enforces `express.json({ limit: "64kb" })`, `x-powered-by` disabled, `nosniff`, `SAMEORIGIN`, and `Referrer-Policy`.
  - **Deployment Note:** Static Hostinger hosting (`dist/`) relies on `public/.htaccess` (`HSTS`, `COOP`, `CSP`, `nosniff`, `SAMEORIGIN`), **not** Express middleware.
