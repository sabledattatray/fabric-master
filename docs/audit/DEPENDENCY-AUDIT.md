# Dependency Audit (`docs/audit/DEPENDENCY-AUDIT.md`)

**Date:** 2026-12-04

- **Runtime Dependencies Cleaned:** Removed duplicate `vite` from `dependencies` (moved to dev-only dynamic import in `server.ts` so `npm ci --omit=dev` works cleanly).
- **Obsolete Types Removed:** Removed `@types/react-router-dom` (`5.3.3`) because `react-router-dom` `7.18.0` provides built-in TypeScript types.
- **Markdown Table Support Added:** Installed `remark-gfm` (`^4.0.1`) for GFM table rendering in `BlogPostPage.tsx`.
- **Node Engine Pinning:** Added `"engines": { "node": ">=20.0.0" }` to `package.json`.
- **Remaining:** Run `npm audit` periodically and avoid blind major-version upgrades outside scheduled maintenance.
