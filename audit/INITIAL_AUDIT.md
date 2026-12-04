# Fabric Master v5.0 — Initial Repository & Technical Audit

**Audit Date:** 2026-12-04  
**Repository:** `D:\Datta Sable\Fabric.dattasable` (`https://github.com/sabledattatray/fabric-master.git`)  
**Baseline Commit:** `3d2e902` (`main`)  
**Audit Branch:** `feat/v5-prd`

---

## 1. Framework & Dependency Inventory

- **Runtime / Build:** Vite `6.2.3`, TypeScript `~5.8.2`, Node.js (ESM + `tsx` `4.21.0` + `esbuild` `0.25.0`)
- **Frontend:** React `19.0.1`, `react-dom` `19.0.1`, `react-router-dom` `7.18.0`, `react-helmet-async` `3.0.0`, `react-markdown` `10.1.0`
- **Styling & UI:** Tailwind CSS `4.1.14` (`@tailwindcss/vite`), `lucide-react` `0.546.0`, `motion` `12.23.24`, `recharts` `3.9.0`, `@fabric-msft/svg-icons` `11.1.0`
- **Validation & Server:** `zod` `4.4.3`, `express` `4.21.2`, `@google/genai` `2.4.0`

---

## 2. Route Inventory (26 Client Routes in `src/App.tsx`)

All 26 routes are lazy-loaded via `React.lazy`:
- **Public Marketing & Overview:** `/`, `/about`, `/labs`, `/resources/open-source`, `/terms`, `/privacy`
- **Calculators & Planning Tools:** `/wizard`, `/results`, `/cost-calculator`, `/reserved-savings`, `/spark-estimator`, `/power-bi-capacity`, `/pricing`, `/fsku-comparisons`, `/fsku/:sku`, `/compare/:pair`
- **Workspace & Studio:** `/workspace`, `/architecture/planner`, `/architecture/onelake`, `/observability`, `/ai-advisor`, `/report`
- **Knowledge & Content:** `/docs`, `/docs/:articleId`, `/blog`, `/blog/:slug`

---

## 3. Calculation Engine, Data & Pricing Inventory

- **Capacity Engine:** `src/lib/calculator.ts` (`calculateCapacity` with Zod schema `WorkloadCalculationSchema`)
- **Pricing Engine:** `src/lib/pricing.ts` (`REGIONAL_PRICING_CATALOG`, `SUPPORTED_CURRENCIES`, `calculateRegionalPricing`, `calculateReservationBreakEven`, `calculateSensitivityAnalysis`)
- **SKU Registry:** `src/data/fskus.ts` (`FABRIC_SKU_DATA` — 11 F-SKUs from F2 to F2048, separating `copilotSupport` from `powerBiFreeUsers`)
- **Scenarios & Reports:** `src/lib/scenarios.ts`, `src/lib/reports.ts`, `src/lib/observability.ts`, `src/lib/architecture.ts`, `src/lib/fabric/advisor/recommendations.ts`
- **Content:** `src/data/articles.ts` (25 docs: 12 full guides + 13 reference-only redirects), `src/data/blog-posts.ts` & `src/data/blog-posts-expansion.ts` (10 full engineering blog posts)

---

## 4. Baseline Test & Build Findings (Classified by Priority)

### P0 — Critical Correctness & Failing Checks
1. **SEO Build Test Failing (`tests/seo-build.test.mjs`, 10/51 failing):**
   - `tests/seo-build.test.mjs` line 45 hardcodes `fabric-master-cover.webp` for all `/blog/*` routes, whereas each of the 10 blog posts now has its own unique topic-specific `.webp` featured image.
2. **Entry Bundle Budget Exceeded (`tests/performance-build.test.mjs`, 1/5 failing):**
   - `dist/assets/index-*.js` is `504,967` bytes, exceeding the `< 500,000` bytes budget by `4,967` bytes.
3. **Inconsistent Currency Formatting (`src/lib/pricing.ts`):**
   - `SUPPORTED_CURRENCIES.INR.format` uses `Math.round(amt / 0.012)` with no decimal places (`₹1,00,915` instead of `₹1,00,915.20`), and uses manual symbol concatenation instead of `Intl.NumberFormat` with `style: "currency"` / consistent 2-decimal formatting as specified in PRD §11.7.

### P1 — High-Priority Product, SEO & Architecture Gaps
4. **Centralized Official Source Registry Missing (PRD §39):**
   - Official Microsoft Learn / Azure Retail Prices references are scattered across `pricing.ts`, `fskus.ts`, and articles rather than a centralized, versioned `OfficialSourceRegistry` with `sourceId`, `title`, `publisher`, `url`, `applicableFeature`, `lastVerifiedDate`, `status`.
5. **Homepage & Navigation Alignment (PRD §5, §7):**
   - `src/components/Layout.tsx` has 4 groups (`Overview`, `Plan & optimize`, `Architecture`, `Explore`) — PRD §5.1 recommends clearer intent-based grouping (`Overview`, `Capacity Planning`, `Architecture`, `FinOps`, `Operations`, `Knowledge`, `Community`) while only exposing implemented pages.
   - `src/pages/Landing.tsx` has a strong dark/light hero, interactive SKU preview, and FAQ, but `money()` helper only formats USD without decimals, and `Hero` / `Trust` sections can be tightened to match PRD §7.2–§7.8.
6. **HTML / Report & Input Security (PRD §35):**
   - Verify XSS/HTML escaping in `src/lib/reports.ts` (`generatePrintableHTMLReport`) and JSON/CSV import size limits in `src/lib/scenarios.ts` and `src/lib/observability.ts`.

### P2 — Documentation, Community & Governance
7. **Open-Source Repository Documentation (PRD §37):**
   - Missing standard open-source community files: `LICENSE` (MIT), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`, and `.github/` issue/PR templates.
8. **Design Tokens Alignment (PRD §6.2):**
   - `src/styles/tokens.css` uses `#f6f8f7` / `#101414`; PRD §6.2 specifies `#F8FAFC` (light) / `#090D14` (dark) with `#0F766E` / `#2DD4BF` accents and `tabular-nums` for financial/capacity metrics.

### P3 — Future / Roadmap Items (Not Yet Implemented)
9. **Planned Modules (PRD §5.1, §18, §25):**
   - Dedicated glossary (`/glossary`), learning paths, full TCO multi-year comparison studio, and live Azure Retail Prices API proxy (keep clearly marked as roadmap / local snapshot rather than placeholder UI).

---

## 5. Baseline Verification Results (2026-12-04)

| Check | Command | Result |
|---|---|---|
| TypeScript | `npm run lint` (`tsc --noEmit`) | **PASS** (0 errors) |
| Readiness Suite | `npm run test:readiness` | **PASS** (29/29) |
| SEO Build Suite | `npm run test:seo` | **FAIL** (41/51 — 10 blog `og:image` mismatches) |
| Performance Suite | `npm run test:performance` | **FAIL** (4/5 — entry chunk `504,967` B > `500,000` B) |
