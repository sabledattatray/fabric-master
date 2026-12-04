# Release Readiness (`docs/audit/RELEASE-READINESS.md`)

**Date:** 2026-12-04 · **Target Version:** `5.0.0` (`chore/open-source-excellence`)

## Checklist
- [x] `package.json` metadata (`fabric-master`, `5.0.0`, `MIT`, `engines.node >= 20.0.0`)
- [x] `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`, `CHANGELOG.md`, `ROADMAP.md`
- [x] `.github/workflows/ci.yml`, Issue templates, PR template
- [x] Real HD `1440×900` screenshots in `docs/screenshots/` & branding assets in `docs/assets/`
- [x] `npm run typecheck`, `npm run build`, and `npm test` passing

## Manual Maintainer Actions Required
1. Review `chore/open-source-excellence` branch and merge to `main` when ready.
2. Update GitHub repository **About** website URL (`https://fabric.dattasable.com`), description, and topics (`microsoft-fabric`, `power-bi`, `capacity-planning`, `finops`, `typescript`, `react`, `vite`).
3. Upload `docs/assets/social-preview.png` (`1280×640`) in GitHub Repository Settings → Social Preview.
4. Confirm Hostinger edge bot-challenge rules allow `Googlebot`, `Bingbot`, and `OAI-SearchBot`.
5. Approve and trigger production deployment + GitHub `v5.0.0` release tag only when ready.
