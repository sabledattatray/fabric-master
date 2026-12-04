# Technical Debt Register (`docs/audits/technical-debt.md`)

**Date:** 2026-12-04

| ID | Area | Severity | Current Behavior | Recommended Correction | Complexity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TD-01 | Unused Imports | P2 | `npm run lint` passes with **0 errors** and **109 unused-import/arg warnings** across legacy pages (`Workspace.tsx`, `Report.tsx`, `AIAdvisor.tsx`, etc.). | Prune unused icon/helper imports incrementally per page. | Low |
| TD-02 | Certification Cluster | P1 | No dedicated DP-600 / DP-700 / DP-800 guide on `fabric.dattasable.com`. | Author verified Microsoft Learn-aligned certification roadmap. | Medium |
| TD-03 | Legacy i18n Scripts | P3 | `fix-i18n.cjs` and `fix-i18n.js` remain in repo root from earlier localization passes. | Archive or remove once confirmed unused by external workflows. | Low |
| TD-04 | E2E Browser Suite | P2 | Unit, SEO, readiness, and bundle tests run via `npm test`, while Playwright E2E is run manually. | Add headless Playwright smoke suite against `vite preview` in CI. | Medium |
