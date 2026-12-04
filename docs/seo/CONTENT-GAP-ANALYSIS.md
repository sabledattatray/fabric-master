# Content Gap Analysis

**Date:** 2026-12-04  
**Scope:** Comparing existing `fabric.dattasable.com` coverage (67 indexable URLs including 15 engineering blogs) against the 4 December 2026 AI Search Queries Report and PRD Keyword Clusters.

---

## 1. Covered Clusters (Strong Foundation)

- **Capacity Sizing & Throttling:** Covered by `/wizard`, `/calculator`, `/observability`, `/docs/fabric-throttling-mechanisms`, and `/blog/fabric-throttling-smoothing-carryforward-metrics`.
- **Fabric Pricing & FinOps:** Covered by `/pricing`, `/cost-calculator`, `/reserved-savings`, `/tco`, 11 `/fsku/*` pages, `/compare/*`, and `/blog/microsoft-fabric-reserved-capacity-vs-payg-break-even`.
- **Core Data Engineering & Architecture:** Covered by 15 long-form blog guides (Lakehouse vs. Warehouse, Direct Lake, Spark Environments, Dataflow Gen2, Metadata Pipelines, Quality Gates, Mirroring/CDC, OneLake Shortcuts, Git/PBIP/TMDL, Activator, Workspace Monitoring).
- **Enterprise AI / Fabric IQ:** Covered by `/publications/fabric-iq-semantic-models-ai-agents-mcp` and `/publications`.

---

## 2. Priority Content Gaps Identified

| Gap | Priority | Related AI Queries (4 Dec 2026) | Recommended Action | Verification Prerequisite |
| :--- | :--- | :--- | :--- | :--- |
| **DP-600 vs. DP-700 & Fabric Certification Roadmap** | **P1** | `Microsoft Fabric certifications` (819), `DP-600 certification` (605), `DP-600 vs DP-700` (482), `DP-800 certification` (280) | Publish an authoritative Certification Roadmap & Exam Comparison guide on `fabric.dattasable.com` linking to official Microsoft Learn study guides. | Verify current Microsoft Learn exam codes, retirement/GA status (especially DP-800 availability), and skills measured before publishing. |
| **Canonical "What is OneLake?" Cornerstone Guide** | **P2** | `What is OneLake` (477 citations, 19.17%) | Enhance `/glossary` and `/blog/onelake-shortcuts-adls-s3-zero-copy-governance` with a dedicated direct-answer definition box (`What is OneLake?`). | Cross-check OneLake security & shortcut caching GA vs. preview notes on Microsoft Learn. |
| **Multi-Agent / MCP Production Governance Deep-Dive** | **P2** | `Enterprise AI agent orchestration` (313 citations, 6.16%) | Expand `/publications/fabric-iq-semantic-models-ai-agents-mcp` with explicit GA vs. Preview status badges and security boundary diagrams. | Verify Microsoft Fabric IQ / Data Agent current GA/Preview documentation. |
| **Cross-Domain Consulting Landing Pages (`dattasable.com`)** | **P3 (External)** | Cluster E (`Microsoft Fabric consultant`, `Power BI migration services`) | Ensure `dattasable.com` service pages link to Fabric Master calculators as proof-of-work and receive contextual author/footer referrals. | Requires access to the `dattasable.com` repository. |
