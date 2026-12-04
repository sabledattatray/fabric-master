<div align="center">

<img src="docs/screenshots/fabric-master-v5.0.1-featured.jpg" alt="Fabric Master v5.0.1 — Open-Source Microsoft Fabric Engineering Intelligence Platform" width="840" />

# Fabric Master

### Open-Source Microsoft Fabric Capacity Planning, Architecture & FinOps Workbench

**Size Capacities • Model F-SKU Pricing • Design OneLake Topologies • Audit Telemetry • Export Executive Reports**

<p>
  <a href="https://fabric.dattasable.com"><strong>Live Application</strong></a> ·
  <a href="https://fabric.dattasable.com/docs"><strong>Documentation</strong></a> ·
  <a href="https://fabric.dattasable.com/blog"><strong>Engineering Blog</strong></a> ·
  <a href="https://fabric.dattasable.com/methodology"><strong>Methodology</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-0078D4?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.1-0F766E?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/github/license/sabledattatray/fabric-master?style=for-the-badge&color=0F766E" alt="MIT License" />
  <img src="https://img.shields.io/github/stars/sabledattatray/fabric-master?style=for-the-badge&color=0078D4" alt="GitHub Stars" />
</p>

</div>

---

## Overview

**Fabric Master** is an independent, open-source engineering and FinOps toolkit for **Microsoft Fabric** (*Plan smarter. Size confidently. Optimize continuously.*). It models workload concurrency, smoothing and throttling behavior, regional F-SKU pricing, reservation break-even utilization (derived dynamically from applicable PAYG vs. 1-year reserved rates), and OneLake storage topologies in a single workbench.

Designed for **Data Platform Architects, Microsoft Fabric Engineers, FinOps Leads, and Consulting Teams**, deterministic sizing and pricing calculations are kept strictly separate from optional AI-generated explanations and are backed by official Microsoft Learn references.

---

## Platform Modules

| Domain | Module | Live Route | What It Solves |
| :--- | :--- | :--- | :--- |
| **Sizing & Workloads** | **Capacity Wizard & Calculator** | [`/wizard`](https://fabric.dattasable.com/wizard) · [`/calculator`](https://fabric.dattasable.com/calculator) | Translates Spark, Data Factory, Warehouse, Lakehouse, and Power BI workloads into CU demand and recommended F-SKUs (`F2`–`F2048`). |
| **Workload Estimators** | **Spark & Power BI Planners** | [`/spark-estimator`](https://fabric.dattasable.com/spark-estimator) · [`/powerbi-capacity`](https://fabric.dattasable.com/powerbi-capacity) | Isolates notebook concurrency, vCore/CU ratios, Direct Lake vs. Import framing, and interactive user peaks. |
| **FinOps & Pricing** | **Cost, Regional & Reserved** | [`/cost-calculator`](https://fabric.dattasable.com/cost-calculator) · [`/pricing`](https://fabric.dattasable.com/pricing) · [`/reserved-savings`](https://fabric.dattasable.com/reserved-savings) | Models PAYG vs. 1-year Reserved break-even utilization (~59.5% threshold), pause/resume schedules, and multi-currency Azure rates. |
| **Executive Economics** | **TCO & Report Builder** | [`/tco`](https://fabric.dattasable.com/tco) · [`/report`](https://fabric.dattasable.com/report) | Compares 3-year total cost of ownership and generates client-ready reports with company/project branding. |
| **Architecture** | **Architecture & OneLake** | [`/architecture/planner`](https://fabric.dattasable.com/architecture/planner) · [`/architecture/onelake`](https://fabric.dattasable.com/architecture/onelake) | Interactive node-based blueprint validation (source, ingestion, storage, governance) and OneLake Shortcut federation design. |
| **Migration** | **Migration Planner** | [`/migration-planner`](https://fabric.dattasable.com/migration-planner) | Maps Synapse, Databricks, Snowflake, or Power BI Premium estates onto target Fabric workspaces and F-SKU tiers. |
| **Operations** | **Observability & AI Advisor** | [`/observability`](https://fabric.dattasable.com/observability) · [`/ai-advisor`](https://fabric.dattasable.com/ai-advisor) | Ingests Fabric Capacity Metrics CSV/JSON exports, detects smoothing/throttling risk, and generates grounded architecture guidance. |
| **Knowledge Hub** | **Docs, Blog & Glossary** | [`/docs`](https://fabric.dattasable.com/docs) · [`/blog`](https://fabric.dattasable.com/blog) · [`/glossary`](https://fabric.dattasable.com/glossary) | 15 long-form engineering articles (1,500+ words each), F-SKU comparisons, and verifiable Microsoft Learn source citations. |

---

## Interface Showcase (HD)

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://fabric.dattasable.com/">
        <img src="docs/screenshots/01-home-workbench.png" alt="Fabric Master — Landing & Interactive Capacity Overview" width="100%" />
      </a>
      <br />
      <strong>Platform Overview &amp; Live Capacity Curve</strong>
      <br />
      <sub>Interactive F-SKU explorer comparing PAYG vs. 1-Year Reserved rates</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://fabric.dattasable.com/workspace">
        <img src="docs/screenshots/02-capacity-calculator.png" alt="Fabric Master — Unified Engineering Workspace" width="100%" />
      </a>
      <br />
      <strong>Unified Engineering Workspace</strong>
      <br />
      <sub>Multi-scenario CU sizing, headroom buffering &amp; F64+ licensing threshold analysis</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="https://fabric.dattasable.com/cost-calculator">
        <img src="docs/screenshots/03-cost-calculator.png" alt="Fabric Master — Microsoft Fabric Cost Calculator" width="100%" />
      </a>
      <br />
      <strong>FinOps Cost &amp; Reserved Savings Matrix</strong>
      <br />
      <sub>Hourly, monthly &amp; annual PAYG vs. 1-Year Reserved ROI breakdown</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://fabric.dattasable.com/architecture/planner">
        <img src="docs/screenshots/04-architecture-planner.png" alt="Fabric Master — Interactive Architecture Planner" width="100%" />
      </a>
      <br />
      <strong>Architecture Design Studio</strong>
      <br />
      <sub>Medallion reference blueprints with live structural validation &amp; SVG/JSON export</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="https://fabric.dattasable.com/observability">
        <img src="docs/screenshots/05-observability.png" alt="Fabric Master — Capacity Observability & Diagnostics" width="100%" />
      </a>
      <br />
      <strong>Capacity Observability &amp; Smoothing Diagnostics</strong>
      <br />
      <sub>100% client-side telemetry ingestion, 24h smoothing peaks &amp; throttling detection</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://fabric.dattasable.com/blog">
        <img src="docs/screenshots/06-engineering-blog.png" alt="Fabric Master — Microsoft Fabric Engineering Blog" width="100%" />
      </a>
      <br />
      <strong>Engineering Blog &amp; Field Notes</strong>
      <br />
      <sub>15 deep-dive technical guides with GFM tables, active TOC &amp; Microsoft Learn citations</sub>
    </td>
  </tr>
</table>

---

## Architecture & Build Pipeline

Fabric Master pairs an interactive **React 19** client workbench with a **build-time static prerendering & SEO verification pipeline** so every public documentation, comparison, and blog route ships as crawlable, zero-layout-shift HTML.

```mermaid
flowchart LR
  A["Deterministic Engines<br/>(Pricing, CU Sizing, Smoothing, TCO)"] --> B["React 19 + TypeScript App<br/>(Vite 6 + Tailwind CSS 4)"]
  B --> C["Sitemap Generator<br/>(67 Indexable Routes)"]
  C --> D["SSR Prerenderer<br/>(scripts/prerender.mjs)"]
  D --> E["Verified Static Dist<br/>(SEO, Readiness & Bundle Gates)"]
```

### UI/UX & Engineering Highlights
- **Deterministic FinOps math:** Pricing, reservation break-even curves, headroom buffers, and 24-hour background smoothing simulations run deterministically in TypeScript with regression tests (`scripts/test-readiness.mjs`).
- **Editorial reading experience:** Blog articles render GitHub-Flavored Markdown (`remark-gfm`) tables, deterministic heading anchors, smooth-scrolling Table of Contents with `IntersectionObserver` active-section tracking, and 16:9 WebP hero media with explicit dimensions to reduce layout shift.
- **Technical SEO & prerendering:** Build-time prerendering (`scripts/prerender.mjs`) emits canonical tags, Open Graph & Twitter Card metadata, `BlogPosting` + `BreadcrumbList` + `SoftwareApplication` JSON-LD schemas, and enforces `< 500 KB` uncompressed main entry bundle budgets.

---

## Calculation Methodology

- **Capacity Sizing (`docs/methodology/capacity-sizing.md`):** Combines Data Factory, Spark, and Power BI CU formulas with a +50% safety headroom buffer (`F2`–`F2048` ceiling clamping). Outputs are planning estimates, not guaranteed production requirements.
- **Pricing & Reservations (`docs/methodology/pricing.md`):** Models PAYG vs. 1-year reserved commitments (`U_break-even = 1 - d`, calculated from the applicable regional discount `d` rather than a universal Microsoft rule) using documented operating-hour assumptions (`730 hrs/month` for continuous baselines).
- **AI Separation:** Optional AI recommendations never mutate deterministic CU or pricing outputs and include a full non-AI fallback.

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, Motion, Lucide Icons |
| **Visualization & Markdown** | Recharts 3, `react-markdown` + `remark-gfm`, custom SVG/Canvas diagrams |
| **Routing & Metadata** | React Router 7, `react-helmet-async`, build-time SSR prerendering (`esbuild` + `scripts/prerender.mjs`) |
| **Server & Validation** | Node.js, Express 4, Zod 4 |
| **Quality & Testing** | Node Test Runner (`test:seo`, `test:readiness`, `test:performance`), Playwright + `@axe-core/playwright` (`test:e2e`), ESLint (`0` warnings), TypeScript (`tsc --noEmit`) |

---

## Project Structure

```text
├── docs/
│   └── screenshots/          # HD 1440×900 workbench & UI showcase screenshots
├── public/
│   ├── images/blog/          # Light-theme 16:9 WebP featured banners & docs visuals
│   └── sitemap.xml           # Generated indexable Category A routes
├── scripts/
│   ├── prerender.mjs         # Static HTML prerenderer for all sitemap routes
│   └── test-readiness.mjs    # 48 deterministic calculation, schema & FinOps parity tests (93.09% line / 77.67% branch)
├── src/
│   ├── components/           # Layout, Navigation, SEO, Report & interactive UI primitives
│   ├── data/                 # F-SKU catalogs, regional pricing, docs & 15 engineering blogs
│   ├── lib/                  # Capacity math, smoothing simulation, telemetry & export engines
│   ├── pages/                # Route views (Calculators, Planners, Observability, Blog, Docs)
│   └── styles/               # Design tokens & responsive editorial/workbench CSS
├── tests/
│   ├── e2e/                  # 18 Playwright functional & WCAG 2.2 AA axe-core browser tests
│   ├── seo-build.test.mjs    # 71 assertions validating prerendered meta, schema & HTML
│   └── performance-build.test.mjs # Route code-splitting & bundle budget enforcement
├── generate-sitemap.js       # Builds sitemap.xml excluding noindex utility routes
└── server.ts                 # Express server for local full-stack execution & API routes
```

---

## Getting Started

### Prerequisites
- **Node.js 20+** (LTS recommended)
- **npm 10+**

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/sabledattatray/fabric-master.git
cd fabric-master

# 2. Install dependencies cleanly
npm ci

# 3. Start the local development server
npm run dev
```

### Production Build & Verification Suite

Run the complete build and automated quality gates before opening a pull request:

```bash
npm run lint               # ESLint checks across src/ and server.ts
npm run typecheck          # TypeScript validation (tsc --noEmit)
npm run build              # Client, sitemap, server bundle & prerendered HTML
npm test                   # Runs 124 tests (test:seo, test:performance & test:readiness)
npm run test:e2e           # Runs 18 Playwright functional & accessibility browser tests
```

---

## Documentation, API & Governance

- **Documentation Hub:** [`docs/README.md`](docs/README.md) · [`docs/methodology/capacity-sizing.md`](docs/methodology/capacity-sizing.md) · [`docs/methodology/pricing.md`](docs/methodology/pricing.md)
- **REST API:** [`docs/api/README.md`](docs/api/README.md) · [`docs/api/openapi.yaml`](docs/api/openapi.yaml) (`POST /api/v1/capacity-evaluation`, `GET /api/v1/health`)
- **Governance & Support:** [`CONTRIBUTING.md`](CONTRIBUTING.md) · [`SECURITY.md`](SECURITY.md) · [`SUPPORT.md`](SUPPORT.md) · [`ROADMAP.md`](ROADMAP.md) · [`CHANGELOG.md`](CHANGELOG.md)

---

## Contributing

Contributions, bug reports, and FinOps methodology improvements are welcome:

1. Fork the repository and create a focused feature branch (`git checkout -b feat/your-improvement`).
2. Keep changes grounded in verifiable Microsoft Fabric behavior and official Microsoft Learn references.
3. Ensure `npm run typecheck`, `npm run build`, and `npm test` all pass.
4. Open a Pull Request using the repository PR template.

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">

**Built by [Datta Sable](https://dattasable.com)** — Independent BI & Automation Consultant

[Website](https://dattasable.com) · [Fabric Master](https://fabric.dattasable.com) · [LinkedIn](https://www.linkedin.com/in/dattasable/) · [GitHub](https://github.com/sabledattatray)

<sub>Fabric Master is an independent open-source planning and educational toolkit. It is not affiliated with, sponsored by, or endorsed by Microsoft. Microsoft Fabric and Power BI are trademarks of their respective owners. Capacity recommendations, pricing estimates, and forecasts are provided for planning purposes and should be validated against official Microsoft documentation and actual workload telemetry before production decisions are made.</sub>

</div>
