# Repository Inventory — Phase 0 Baseline

- **Repository:** `https://github.com/sabledattatray/fabric-master.git` (`origin`)
- **Branch:** `remediation/v6-engineering-excellence` (branched from `main` at `6a29157`)
- **Runtime:** Node.js `v24.15.0`, npm `11.12.1`
- **Lockfile:** `package-lock.json`
- **Deployment:** Static build (`dist/` with 92 prerendered routes) deployed to Hostinger (`https://fabric.dattasable.com/`); optional Express (`server.ts`) and Vercel serverless (`api/v1/capacity-evaluation.ts`) entrypoints.
- **Baseline Checks (HEAD `6a29157`):**
  - `npm run lint`: exit `0`
  - `npm run typecheck`: exit `0`
  - `npm run build`: exit `0` (92 prerendered routes, `dist/server.cjs` 12.7 KB)
  - `npm test`: exit `0` (`76` SEO/performance tests + `49` readiness tests = `125` passed, `0` failed)
  - `npm run test:e2e`: exit `0` (`18` Chromium E2E + axe-core WCAG 2.1/2.2 AA tests passed)
  - `npm audit --omit=dev`: exit `1` (`3` moderate vulnerabilities: `qs`, `semver`; `0` high/critical)
