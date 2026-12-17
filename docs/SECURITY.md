# Security & Privacy Controls

- **Local-First Processing:** Capacity sizing, telemetry CSV/JSON parsing, and PDF/CSV/MD/IaC exports run locally in the browser; no telemetry or scenario files are sent to external servers by default.
- **Input & Output Hardening:** Zod `.finite()` schema validation rejects `NaN`/`Infinity`/negative/out-of-bounds payloads; HTML/SVG outputs escape unsafe tags; CSV exports neutralize formula prefixes (`=`, `+`, `-`, `@`).
- **Server Headers (`server.ts`):** Disables `x-powered-by`, enforces `64kb` JSON limit, sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Content-Security-Policy`.
- **Dependency Audit (`npm audit --omit=dev`):** 3 moderate advisories (`qs`, `semver`), 0 high, 0 critical.
