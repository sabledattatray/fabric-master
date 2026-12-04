# Accessibility Verification Report (`docs/verification/ACCESSIBILITY-REPORT.md`)

**Date:** 2026-12-04 · **Target:** WCAG 2.2 AA

- **Automated Checks:**
  - All 69 prerendered routes pass `tests/seo-build.test.mjs` checks for `class="skip-link"`, `id="main-content"`, `name="viewport"`, single `<h1>`, and image `alt` attributes.
  - PageSpeed Insights Lighthouse Accessibility score: **100** (2026-12-04 15:38 IST).
  - Resolved `Identical links have the same purpose` diagnostic by differentiating `Datta Sable (Author profile)` vs. `Datta Sable Consulting` links in `Landing.tsx` and `Footer.tsx`.
- **Keyboard & Theme Verification:**
  - Dark black theme (`#000000` canvas, `#f8fafc` primary text) and light theme (`#f8fafc` canvas, `#0f172a` text) preserve high contrast.
  - Native `<details>`/`<summary>` used in `<FormulaCitationDrawer />` and blog TOC; `aria-current="location"` tracks active TOC headings.
- **Limitation:** Complete WCAG 2.2 AA compliance cannot be claimed from automated checks alone; manual screen-reader (NVDA/VoiceOver) testing is recommended.
