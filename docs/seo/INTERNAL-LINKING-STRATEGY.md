# Internal Linking Strategy

**Date:** 2026-12-04  
**Goal:** Connect educational content, FinOps calculators, architecture tools, and author/consulting identity with descriptive, non-repetitive contextual links.

---

## 1. Core User & Crawler Journeys

1. **FinOps Sizing Journey:**  
   `Engineering Blog (/blog/microsoft-fabric-capacity-planning-workload-first)` → `Capacity Wizard (/wizard)` → `Cost Calculator (/cost-calculator)` → `Reserved Savings (/reserved-savings)` → `SKU Comparison (/compare/f32-vs-f64)` → `TCO Planner (/tco)` → `Author / Consulting (/authors/datta-sable → dattasable.com)`.
2. **Architecture & Governance Journey:**  
   `Blog (/blog/onelake-shortcuts-adls-s3-zero-copy-governance)` → `OneLake Visualizer (/architecture/onelake)` → `Architecture Planner (/architecture/planner)` → `Docs (/docs/security-and-governance)` → `Methodology (/methodology)`.
3. **Observability & Operations Journey:**  
   `Blog (/blog/fabric-throttling-smoothing-carryforward-metrics)` → `Capacity Observability (/observability)` → `Docs (/docs/monitoring-with-capacity-metrics)` → `Blog (/blog/microsoft-fabric-activator-event-driven-alerts-automation)`.
4. **Enterprise AI & Authority Journey:**  
   `Publications Hub (/publications)` → `Fabric IQ Companion (/publications/fabric-iq-semantic-models-ai-agents-mcp)` → `Author Profile (/authors/datta-sable)` → `External Consulting (dattasable.com)`.

---

## 2. Implementation Notes

- Every blog post links contextually to relevant calculators (`/cost-calculator`, `/reserved-savings`, `/observability`, `/tco`), related blog guides, documentation (`/docs/...`), and official Microsoft Learn references.
- `src/components/KnowledgeGraphLinks.tsx` cross-links `/fsku/:sku` and `/compare/:pair` pages cleanly.
- Non-indexable utility pages remain reachable for users in navigation while excluded from `sitemap.xml` and `robots.txt` crawling.
