# Fabric Master v5.0.1 — Production Dependency Security Report

**Audit Command:** `npm audit --omit=dev`  
**Audit Date:** 2026-12-04  
**Branch:** `chore/v5.0.1-production-stabilization`  

## 1. Summary Before vs. After Remediation

| Severity | Before (`223d48e`) | After (`npm audit fix`) | Status |
| :--- | ---: | ---: | :--- |
| **Critical** | 1 | **0** | Resolved (`proxy-addr` -> `2.0.8`) |
| **High** | 10 | **0** | Resolved (`react-router-dom` -> `7.18.7`, `zod` -> `4.6.7`, `vite`/`postcss`/`nanoid`/`browserslist`/`source-map-js`/`ws`/`body-parser`) |
| **Moderate** | 3 | **1** (`qs` via `express`, 2 CVEs) | Justified exception (server-only, not in browser bundle or static deploy) |
| **Total Production Advisories** | **14** | **1 package (moderate)** | **Gate Passed: 0 Critical, 0 High** |

## 2. Individual Advisory Investigation & Disposition

| Package | Advisory ID(s) | Severity | Direct / Transitive | Dependency Path | Patched / Action Taken | Browser Bundle? | Build-Time? | Express API? | Production Applicability & Remediation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `proxy-addr` | GHSA-jqcg-44mw-7w3h | **Critical** | Transitive | `express` -> `proxy-addr` | Upgraded to **`2.0.8`** (`npm audit fix`) | No | No | Yes | Resolved. Express not deployed on Hostinger static host. |
| `react-router-dom` / `react-router` | GHSA-qwww-vcr4-c8h2, GHSA-2rq8-3rm6-2w8f, GHSA-qhgm-jj2j-75wj, GHSA-x8j4-g9rr-8j87, +3 mod | **High** | Direct (`react-router-dom`) | Direct | Upgraded to **`7.18.7`** (`npm audit fix`) | **Yes** | Yes | No | Resolved via non-breaking patch upgrade; verified by `npm run build` + `npm run test:e2e`. |
| `zod` | GHSA-mrhx-c7xc-m3w5 | **High** | Direct (`zod`) | Direct | Upgraded to **`4.6.7`** (`npm audit fix`) | **Yes** | Yes | Yes | Resolved via non-breaking minor/patch upgrade; verified by 47/47 unit tests. |
| `vite` | GHSA-587h-7wmj-h5pm, +4 | **High** | Transitive (`@vitejs/plugin-react` / `@tailwindcss/vite`) | `dependencies` -> `vite` | Upgraded via `npm audit fix` | No | **Yes** | No | Resolved. Build-time only, never shipped in `dist/`. |
| `postcss` | GHSA-r28c-9q8g-f849, GHSA-fxqj-rqcc-2cmp | **High** | Transitive | `@tailwindcss/vite` -> `vite` -> `postcss` | Upgraded via `npm audit fix` | No | **Yes** | No | Resolved. Build-time CSS processing only. |
| `nanoid` | GHSA-28wg-ghj8-5hjv, GHSA-2v37-7h3g-55p8 | **High** | Transitive | `vite`/`postcss` -> `nanoid` | Upgraded via `npm audit fix` | No | **Yes** | No | Resolved. Build-time only. |
| `browserslist` | GHSA-c83g-rgw3-j3cx, GHSA-73wf-gq98-2v4g | **High** | Transitive | Build tooling -> `browserslist` | Upgraded via `npm audit fix` | No | **Yes** | No | Resolved. Build-time only. |
| `source-map-js` | GHSA-68fv-2mgg-jv7q | **High** | Transitive | `postcss` -> `source-map-js` | Upgraded via `npm audit fix` | No | **Yes** | No | Resolved. Build-time only. |
| `body-parser` | GHSA-27r3-jxmh-p828, GHSA-v422-hmwv-36x6 | **High** | Transitive | `express` -> `body-parser` | Upgraded via `npm audit fix` | No | No | Yes | Resolved. Express server only (`server.ts` has `64kb` body limit). |
| `ws` | GHSA-37g9-w4hg-h9qr | **High** | Transitive | `@google/genai` -> `ws` | Upgraded via `npm audit fix` | No | No | Optional | Resolved. Not used in static client bundle. |
| `baseline-browser-mapping` | GHSA-w5vr-8v7q-w6rv | Moderate | Transitive | `browserslist` -> `baseline-browser-mapping` | Upgraded via `npm audit fix` | No | **Yes** | No | Resolved. Build-time only. |
| `protobufjs` | GHSA-j3f2-48v5-ccww | Moderate | Transitive | `@google/genai` -> `protobufjs` | Upgraded via `npm audit fix` | No | No | Optional | Resolved. Not shipped in static client bundle. |
| `qs` | GHSA-4mjr-xmp4-gh2g, GHSA-6pq8-jhm2-2vcw | Moderate | Transitive | `express` (`4.22.2`) -> `qs` (`6.15.4`) | **Retained (`express@4.x` pin)** | **No** | **No** | Yes (`server.ts` local only) | **Not applicable to static production deployment.** Hostinger serves `dist/` only; `qs` is excluded from Vite browser chunks. Compensating control: `server.ts` is local-only and `.htaccess` blocks `/api/*` fallback on production. Remediation plan: upgrade `express` to `5.x` in a future major release. |
