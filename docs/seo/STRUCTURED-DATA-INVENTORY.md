# Structured Data Inventory (JSON-LD)

**Date:** 2026-12-04  
**Emitter:** `src/components/SEO.tsx` + route-specific schemas in `src/pages/*`.

---

## 1. Global Base Schemas (Emitted via `SEO.tsx`)

| Schema `@type` | Entity / Scope | Key Properties |
| :--- | :--- | :--- |
| `WebSite` | `https://fabric.dattasable.com` | `name: "Fabric Master"`, `author: Person (Datta Sable)`, `SearchAction` (`/docs?q={search_term_string}`) |
| `Organization` | `Fabric Master` | `url`, `logo` (`favicon.svg`), `sameAs` (GitHub, `dattasable.com`, LinkedIn), `founder: Person (Datta Sable)` |
| `SoftwareApplication` | `Fabric Master` | `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web"`, free `Offer` (`price: "0"`, `USD`) |
| `Person` | `Datta Sable` | `jobTitle`, `url: "https://dattasable.com"`, `sameAs` (GitHub, LinkedIn) |
| `WebPage` | Active canonical route | `@id`, `url`, `inLanguage: "en"`, `name`, `description` |
| `BreadcrumbList` | Route hierarchy | 2-tier default (`Home -> Page`) or 3-tier via `breadcrumbs` prop (`Home -> Section -> Item`) |

---

## 2. Route-Specific Schemas

| Route Pattern | Schema `@type` | Source File | Notes |
| :--- | :--- | :--- | :--- |
| `/blog/:slug` | `BlogPosting` | `src/pages/BlogPostPage.tsx` | `headline`, `description`, `image`, `datePublished`, `dateModified`, `author`, `publisher`, `articleSection`, `keywords`, measured `wordCount`, `inLanguage: "en"`. |
| `/fsku/:sku` | `FAQPage` | `src/pages/FskuDetailPage.tsx` | Visible SKU FAQs only (`Question` / `Answer`). |
| `/compare/:pair` | `FAQPage` | `src/pages/SkuComparisonDetail.tsx` | Visible comparison FAQs only. |
| `/publications` | `CollectionPage` | `src/pages/PublicationsHub.tsx` | Links verified external publications and companion guide. |
| `/publications/fabric-iq-semantic-models-ai-agents-mcp` | `TechArticle` | `src/pages/PublicationCompanion.tsx` | Includes `isBasedOn` linking to original Microsoft Community Hub article. |
| `/authors/datta-sable` | `ProfilePage` | `src/pages/AuthorProfile.tsx` | Links `mainEntity` `Person` to `sameAs` profiles. |

---

## 3. Validation Rules Enforced

- Exactly **1** `BreadcrumbList` per page (duplicate `BreadcrumbList` emissions on `/publications`, `/publications/...`, and `/authors/datta-sable` were eliminated).
- No fabricated `AggregateRating`, `Review`, or unverified certification credentials.
