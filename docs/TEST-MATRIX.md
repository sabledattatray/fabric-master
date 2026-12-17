# Verification & Test Matrix

| Suite | Command | Scope |
| :--- | :--- | :--- |
| Lint | `npm run lint` | ESLint across `src/` and `server.ts` |
| Typecheck | `npm run typecheck` | `tsc --noEmit` |
| Build & Prerender | `npm run build` | Vite bundle, `dist/server.cjs`, 92 prerendered routes |
| SEO & Performance | `npm run test:seo` & `npm run test:performance` | 76 build/SEO/budget checks |
| Unit & Regression | `npm run test:readiness` | `tests/readiness.test.ts` (including Phase 8 FR-001..016 cases) |
| E2E & Accessibility | `npm run test:e2e` | 18 Chromium Playwright functional + axe-core WCAG 2.1/2.2 AA tests |
