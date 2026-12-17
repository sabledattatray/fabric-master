# Security Audit — Phase 0

- **Headers (`server.ts`):** Sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, disables `x-powered-by`, limits JSON body to `64kb`.
- **Static Hosting (`.htaccess`):** Synchronized to `dist/.htaccess`.
- **Client-Side Privacy:** Telemetry parsing (`src/lib/observability.ts`), scenarios (`src/lib/scenarios.ts`), and report generation (`src/lib/reports.ts`) execute 100% locally in-browser with HTML/XSS escaping and CSV formula-injection neutralization (`'`, `=`, `+`, `-`, `@`).
- **Dependency Audit (`npm audit --omit=dev`):** `3` moderate vulnerabilities (`qs` 2.2.5–6.16.0 via `express`, `semver` 6.0.0–6.3.1); `0` high, `0` critical.
- **Gaps:** `api/v1/capacity-evaluation.ts` lacks explicit payload size/NaN guard parity if invoked directly; `server.ts` lacks `Content-Security-Policy` header for Express mode.
