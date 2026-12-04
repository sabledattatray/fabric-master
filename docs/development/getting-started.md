# Development Guide

## Prerequisites
- **Node.js >= 20.0.0**
- **npm >= 10**

## Commands

| Command | Purpose |
| :--- | :--- |
| `npm ci` | Clean, reproducible dependency install from `package-lock.json` |
| `npm run dev` | Starts Express + Vite middleware dev server (`http://localhost:3000`) |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run build` | Downloads assets (with local fallback), generates `sitemap.xml`, builds Vite + server bundle, prerenders 67 static routes |
| `npm test` | Runs SEO, performance budget, and FinOps readiness test suites |
| `npm run clean` | Cross-platform cleanup of `dist/`, `.prerender/`, and `server.js` |
