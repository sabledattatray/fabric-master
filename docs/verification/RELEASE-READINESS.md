# Fabric Master — Release Readiness & Formal Release Notes

**Repository:** `https://github.com/sabledattatray/fabric-master`  
**Homepage:** `https://fabric.dattasable.com/`  
**License:** MIT  
**GitHub Releases Published Prior to v5.0.1:** `0` (verified via GitHub API)

## Repository Metadata Audit (Task 10)
- **Description:** Verified (`Independent open-source Microsoft Fabric capacity planning, architecture, pricing, workload assessment and FinOps engineering toolkit.`)
- **Homepage URL:** Verified (`https://fabric.dattasable.com/`)
- **Topics:** 13 topics (`microsoft-fabric`, `finops`, `capacity-planning`, `onelake`, `power-bi`, etc.)
- **Governance Files:** `README.md`, `LICENSE`, `CHANGELOG.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CITATION.cff`, `SUPPORT.md` all present.

---

## Draft Release Notes — `v5.0.0` (Baseline Release)
- Centralized Microsoft Learn & Azure Official Source Registry (`src/data/sourceRegistry.ts`).
- Semantic Model Analyzer (`.bim` / `.tmdl`) & Direct Lake fallback warnings (`/power-bi-capacity`).
- 12-domain Interactive Governance Readiness Assessment (`/governance`) with Markdown remediation export.
- Verified Certification Learning Center (`/certifications`) covering DP-600, DP-700, and DP-800.
- Security hardening: HTML/XSS escaping in printable reports, CSV formula-injection guard (`=+-@`), 512 KB JSON import guard, and `.htaccess` security headers.
- 69 prerendered indexable routes, `sitemap.xml` with image metadata, `llms.txt`, and `.well-known/ard.json`.

---

## Draft Release Notes — `v5.0.1` (Production Stabilization & QA)
- **Zero ESLint Technical Debt:** Resolved all 109 legacy unused-var warnings (`0` errors, `0` warnings).
- **Security Gate Passed:** Resolved all 1 critical and 10 high-severity production `npm audit` advisories (`docs/verification/DEPENDENCY-SECURITY-REPORT.md`); added `.htaccess` `/api/*` 404 boundary so unbacked API routes do not return `HTTP 200` SPA HTML.
- **Automated Functional & Accessibility Suite:** Added Playwright + `@axe-core/playwright` (`18/18` passing) in GitHub Actions CI with failure screenshot/report uploads; fixed form labeling on `/power-bi-capacity` and step-indicator contrast on `/wizard`. Manual NVDA/VoiceOver testing remains blocked in headless CI.
- **Expanded Calculation Validation:** Extracted `src/lib/migration.ts`; expanded unit tests (`48/48` passing, `94.44%` branch coverage on `calculator.ts`, `94.12%` on `governance.ts`, `93.88%` on `semanticModel.ts`, `124/124` total `npm test` passing).
- **Public Build Information & Privacy Telemetry:** Added safe `dist/build-info.json` + Footer build badge (`v5.0.1 · Engine 4.0.2026.10`) and local-first anonymized event tracking (`src/lib/analytics.ts`).
- **Production Route & Security Verification:** Verified `69/69` live routes (`PRODUCTION-ROUTE-MATRIX.csv`), Hostinger `.htaccess` headers, and static-only hosting boundary.

**Recommendation:** Ready for merge approval to `main`, GitHub release publication (`v5.0.0` / `v5.0.1`), and Hostinger static deployment.
