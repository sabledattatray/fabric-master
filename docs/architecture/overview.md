# Architecture Overview

Fabric Master is a React 19 + TypeScript single-page workbench paired with a build-time static prerendering pipeline and an Express API server.

```mermaid
flowchart TB
  UI["React 19 + Tailwind CSS 4<br/>(Calculators, Planners, Blog, Docs)"] --> Engines["Deterministic Engines (src/lib/)<br/>calculator.ts, pricing.ts, observability.ts, reports.ts"]
  UI --> SSG["Build-Time Prerenderer<br/>(generate-sitemap.js + scripts/prerender.mjs)"]
  API["Express 4 Server (server.ts)<br/>POST /api/v1/capacity-evaluation"] --> Engines
  SSG --> Dist["Static Dist Output (67 Category A Routes)"]
```

- **Local-First Execution:** Calculators, telemetry parsing (`parseTelemetryCSV` / `parseTelemetryJSON`), and printable HTML/PDF reports execute deterministically in browser memory without sending private telemetry to external servers.
- **Static SEO Delivery:** `scripts/prerender.mjs` renders every sitemap route to static HTML (`dist/<route>/index.html`) so search engines and AI crawlers receive complete semantic content and JSON-LD.
