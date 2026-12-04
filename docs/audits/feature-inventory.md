# Feature Inventory & Classification (`docs/audits/feature-inventory.md`)

**Date:** 2026-12-04

| Feature / Route | Classification | Notes & Evidence |
| :--- | :--- | :--- |
| Landing (`/`) | **Production-ready** | Responsive `-sm.webp` images, live F-SKU curve, FAQ schema. |
| Capacity Wizard & Workspace (`/wizard`, `/workspace`) | **Production-ready** | Multi-scenario persistence, Zod validation, CU sizing. |
| Cost Calculator, Pricing, Reserved Savings (`/cost-calculator`, `/pricing`, `/reserved-savings`) | **Production-ready** | Regional multipliers, EA discount %, dynamic break-even, currency formatting. |
| TCO Planner (`/tco`) | **Production-ready** | 3-year forecast, F32 vs. F64 viewer licensing break-even, BCDR & egress. |
| Capacity Observability (`/observability`) | **Production-ready** | CSV/JSON telemetry ingestion, 24h vs. 5m bursting/smoothing simulator. |
| Architecture Planner (`/architecture/planner`) | **Production-ready** | 9 reference templates, rule validation, SVG/JSON export, Sync to Calculator. |
| OneLake Visualizer (`/architecture/onelake`) | **Production-ready** | Interactive OneLake & Shortcut topology explorer. |
| Spark & Power BI Estimators (`/spark-estimator`, `/power-bi-capacity`) | **Production-ready** | Dedicated workload planners with FAQ schema. |
| Migration Planner (`/migration-planner`) | **Production-ready** | Synapse, Databricks, and Power BI Premium migration mapping. |
| Decision Report (`/report`) | **Production-ready** | Print/PDF, HTML, CSV, Markdown Brief, Bicep & Terraform IaC exports. |
| Engineering Advisor (`/ai-advisor`) | **Functional (Non-AI Fallback)** | Grounded deterministic recommendations + prompt-injection sanitization. |
| Knowledge Hub (`/docs`, `/blog`, `/glossary`, `/methodology`, `/fsku/*`, `/compare/*`) | **Production-ready** | 67 prerendered Category A routes, 15 engineering blogs, source registry. |
| Labs (`/labs`) | **Experimental** | Marked `noindex`, excluded from `sitemap.xml` and `robots.txt`. |
| Certification Roadmap (DP-600/DP-700/DP-800) | **Missing (Planned P2)** | Requires official Microsoft Learn objective verification before authoring. |
