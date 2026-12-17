# 14 — Release Notes v6.0.0 Stable

- **Canonical Engineering Engine:** Added `units.ts`, `catalog.ts`, `calibrated.ts` (Mode B pilot-run modeling), deterministic `inputHash`/`calculationId` provenance, and explicit `F2048+` multi-capacity overflow.
- **FinOps & Licensing:** Unified `40.56%` (`0.5944`) 1-Year RI rate, enriched `OFFICIAL_SOURCE_REGISTRY`, and centralized conditional F64+/Copilot licensing rules (`licensing.ts`).
- **Architecture & Workspace:** Added 9-dimension readiness reporting, duplicate-ID/dangling-edge checks, historical `v2.0`->`v4.0` schema migration, backup/restore, and zero-denominator `"N/A"` scenario comparisons.
- **Security & Cross-Browser:** Resolved all production (`--omit=dev`) `npm audit` advisories (`0` vulnerabilities) and expanded Playwright E2E + responsive (`320px`–`1920px`) coverage to Chromium, Firefox, and WebKit.
