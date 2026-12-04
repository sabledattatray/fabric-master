# Performance Verification Report (`docs/verification/PERFORMANCE-REPORT.md`)

**Date:** 2026-12-04

## 1. Build Bundle Budgets (`npm run test:performance` — 5/5 passing)
- **Main Application Entry:** `index-*.js` ~`278.57 KB` uncompressed (`74.78 KB` gzip), well below the `< 500 KB` budget.
- **Route Code Splitting:** Heavy routes (`Landing`, `Workspace`, `ArchitecturePlanner`, `AIAdvisor`, `GovernanceAssessment`, `Certifications`) are emitted as separate lazy-loaded chunks.
- **Landing Media Optimization:** Responsive `-sm.webp` (`780×439` and `960×540`) images with `srcSet`, `sizes`, `width`, and `height` save ~450 KiB on initial load.

## 2. Lighthouse Lab Baseline (PageSpeed Insights Desktop, 2026-12-04 15:38 IST, prior to `01778ed` deploy)
- **Performance:** `96` (`FCP 0.5s`, `LCP 0.6s`, `TBT 20ms`, `CLS 0`, `SI 1.9s`)
- **Accessibility:** `100` · **Best Practices:** `100` · **SEO:** `100` · **Agentic Browsing:** `2/4` (remediated to `llms.txt` Markdown links + `ard.json` in `01778ed`).
- **Field Data:** No CrUX real-user field data available; INP is not fabricated. Re-run PageSpeed Insights after deploying `chore/prd-independent-verification`.
