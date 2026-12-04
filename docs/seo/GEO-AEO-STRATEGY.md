# GEO & AEO Strategy — Fabric Master

**Date:** 2026-12-04  
**Goal:** Structure technical content so both human engineers and generative/answer engines can retrieve accurate, self-contained, source-attributed answers.

---

## 1. Generative Engine Optimization (GEO) Content Blueprint

Every major technical article in `src/data/blog-posts.ts` and `src/data/blog-posts-expansion.ts` follows a consistent, machine-readable structure:

1. **Single Descriptive `<h1>`:** Matches primary search intent without clickbait.
2. **Direct-Answer Opening:** First 2–3 paragraphs define the concept, scope, and architectural trade-offs cleanly.
3. **Interactive Table of Contents (`ON THIS PAGE`):** Deterministic `#slug` anchors on every `<h2>` with smooth scroll and `IntersectionObserver` tracking.
4. **Structured Comparison Tables:** Rendered as semantic HTML `<table>` elements via `remark-gfm` for scannable feature/cost/latency comparisons.
5. **Formulas, Concrete Examples & Checklists:** Self-contained sections (e.g., `U_break-even = 1 - d`, Medallion Bronze/Silver/Gold rules, production checklists).
6. **Limitations & Anti-Patterns:** Explicit "When NOT to use X" and "Common pitfalls" sections to prevent misleading absolutes.
7. **Official Microsoft References:** Direct links to `learn.microsoft.com/en-us/fabric/...` at the end of every guide.
8. **Author & Freshness Metadata:** Visible author attribution (`Datta Sable`), published/updated dates, and `BlogPosting` JSON-LD with measured `wordCount`.

---

## 2. Answer Engine Optimization (AEO) Principles

- **Server-Rendered HTML First:** All 67 indexable routes are prerendered at build time by `scripts/prerender.mjs` into `dist/<route>/index.html`, ensuring crawlers and answer engines never encounter an empty `<div id="root"></div>`.
- **Question-Aligned Subheadings:** Use clear `<h2>` / `<h3>` headings that directly answer natural-language engineering questions (*How Fabric Mirroring works under the hood*, *The break-even formula for PAYG vs. Reserved Capacity*, *When NOT to use Fabric Mirroring*).
- **Evidence & Uncertainty Boundaries:** Clearly distinguish Microsoft Learn specifications from illustrative modeling assumptions (`PlanningAssumptions` component and `/methodology`).

---

## 3. Non-Negotiable Editorial Guardrails

- Never fabricate pricing, private analytics, customer case studies, or Microsoft MVP/partner claims.
- Never promise guaranteed search rankings or AI citation share.
- Maintain the independence disclaimer across author, publication, and methodology pages.
