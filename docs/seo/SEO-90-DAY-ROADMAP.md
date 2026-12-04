# 90-Day SEO, GEO & AEO Roadmap

**Start Date:** 2026-12-04  
**Scope:** Post-implementation roadmap across `fabric.dattasable.com` (in-repo) and `dattasable.com` (external site).

---

## Days 1–30: Technical Foundation & Indexing Hygiene (Current Sprint)
- Complete deployment of P0/P1/P2 technical SEO fixes (`robots.txt`, `llms.txt`, canonical normalization, `remark-gfm`, TOC active tracking, metadata length tightening, single `BreadcrumbList` enforcement) after explicit owner approval.
- Submit updated `https://fabric.dattasable.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools; verify zero crawl errors or Hostinger bot-interstitial interference for verified bots (`Googlebot`, `Bingbot`, `OAI-SearchBot`).
- Coordinate canonical cross-domain links from `dattasable.com` consulting/services pages to Fabric Master calculators.

## Days 31–60: Priority Content Gap Closure
- Verify current Microsoft Learn objectives and exam availability for **DP-600**, **DP-700**, and **DP-800**, then publish a canonical Certification Roadmap & Exam Comparison guide on `fabric.dattasable.com` (with FAQ schema and zero leaked questions).
- Add a direct-answer **"What is OneLake?"** cornerstone block and architecture diagram to `/glossary` and OneLake documentation.
- Expand `/publications/fabric-iq-semantic-models-ai-agents-mcp` with explicit GA vs. Preview boundaries for Fabric IQ, Semantic Models, and MCP agent orchestration.

## Days 61–90: Measurement, Iteration & Ecosystem Authority
- Compare 30/60/90-day AI Search Queries Report exports (citations, unique grounding queries, citation share on pricing & architecture clusters) alongside Google Search Console impressions/clicks.
- Audit Core Web Vitals (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1) at the 75th percentile on top-landing blog and calculator routes.
- Expand verified external community publications in `src/data/publications.ts` as new articles are published.
