# Accessibility Audit (`docs/audits/accessibility-audit.md`)

**Date:** 2026-12-04 · **Target:** WCAG 2.2 AA

- **Automated Landmarks (`tests/seo-build.test.mjs`):** All 67 prerendered routes verified to expose `class="skip-link"`, `id="main-content"`, `name="viewport"`, single `<h1>`, and `alt` on all `<img>` tags.
- **Link Purpose & Semantics:** Differentiated `Datta Sable (Author profile)` vs. `Datta Sable Consulting` links in `Landing.tsx` and `Footer.tsx`.
- **Keyboard & Focus:** Mobile navigation drawer (`Layout.tsx`) traps focus and closes on `Escape`; blog TOC links use `aria-current="location"` and smooth-scroll handlers; `<FormulaCitationDrawer />` uses native accessible `<details>`/`<summary>`.
- **Themes:** Both dark (`#000000` canvas) and light (`#f8fafc` canvas) themes preserve high-contrast foreground tokens.
