# Keyword Ownership Matrix & Cannibalization Prevention

**Last Verified:** 2026-12-04  
**Scope:** Cross-domain intent separation between `https://dattasable.com` (Consulting & Identity) and `https://fabric.dattasable.com` (Fabric Master Engineering & Knowledge Platform).

---

| Cluster | Primary Keyword | Search Intent | Primary Destination URL | Supporting URLs | Baseline AI Citations (4 Dec 2026) | Cannibalization Guardrail |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A: Architecture** | Microsoft Fabric architecture | Informational / Architectural | `https://fabric.dattasable.com/docs/understanding-fabric-capacities` & `/blog/fabric-lakehouse-vs-warehouse-decision-guide` | `/blog/onelake-shortcuts-adls-s3-zero-copy-governance`, `/blog/microsoft-fabric-mirroring-cdc-latency-capacity-cost` | 1,082 citations (30.11%) | Keep conceptual & engineering architecture on `fabric.dattasable.com`; keep project case studies on `dattasable.com`. |
| **A: OneLake** | What is OneLake | Informational / Definitional | `https://fabric.dattasable.com/blog/onelake-shortcuts-adls-s3-zero-copy-governance` | `/glossary`, `/architecture/onelake` | 477 citations (19.17%) | `/architecture/onelake` is utility/non-indexable; editorial guide owns organic/AI search intent. |
| **A: Direct Lake** | Direct Lake architecture | Technical Deep-Dive | `https://fabric.dattasable.com/blog/direct-lake-fabric-query-modes-fallback-capacity` | `/power-bi-capacity` | — | Calculator on `/power-bi-capacity`, deep-dive tradeoffs on `/blog/...`. |
| **B: Pricing** | Microsoft Fabric pricing / Fabric pricing | Commercial Investigation / Tool | `https://fabric.dattasable.com/pricing` & `https://fabric.dattasable.com/cost-calculator` | `/reserved-savings`, `/tco`, `/blog/microsoft-fabric-reserved-capacity-vs-payg-break-even` | 957 + 319 + 494 citations | Consolidate regional matrix on `/pricing`, interactive math on `/cost-calculator`, FinOps narrative on `/blog/...`. |
| **B: F64 Pricing** | Fabric F64 pricing | SKU-Specific Evaluation | `https://fabric.dattasable.com/fsku/f64` | `/compare/f32-vs-f64`, `/compare/f64-vs-f128` | 327 citations (30.62%) | Each SKU slug (`/fsku/f2`–`/fsku/f2048`) owns its exact tier; comparisons live under `/compare/*`. |
| **C: Certifications** | Microsoft Fabric certifications / DP-600 / DP-700 / DP-800 | Educational / Exam Prep | **Gap — Pending Verified Content** (`fabric.dattasable.com/docs` or `/blog`) | `dattasable.com` certification notes (external) | 819 + 799 + 628 + 605 + 482 + 280 | Do not duplicate guides across domains; assign canonical certification roadmap to `fabric.dattasable.com`. |
| **D: Enterprise AI** | Fabric IQ / Enterprise AI agent orchestration / MCP | Technical / Emerging | `https://fabric.dattasable.com/publications/fabric-iq-semantic-models-ai-agents-mcp` | `/publications`, `/authors/datta-sable` | 313 citations (6.16%) | Companion guide links back to canonical external publication without copying full external text. |
| **E: Consulting** | Microsoft Fabric consultant / BI consulting | Commercial / Services | `https://dattasable.com` (External Primary Site) | `https://fabric.dattasable.com/authors/datta-sable`, `/about` | — | `fabric.dattasable.com` routes consulting enquiries to `dattasable.com` without turning tools into sales pages. |
