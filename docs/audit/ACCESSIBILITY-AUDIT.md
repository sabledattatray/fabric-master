# Accessibility Audit (`docs/audit/ACCESSIBILITY-AUDIT.md`)

**Date:** 2026-12-04 · **Target:** WCAG 2.2 AA

- **Landmarks & Skip Navigation:** Every prerendered page exposes `class="skip-link"` and `id="main-content"` (verified across all 67 routes by `tests/seo-build.test.mjs`).
- **Heading Hierarchy:** Single `<h1>` per page, sequential `<h2>`/`<h3>` sections, deterministic `#slug` anchors, and `aria-current="location"` on active blog TOC links.
- **Mobile Navigation & Focus Management:** `Layout.tsx` traps focus cleanly inside the mobile drawer, supports `Escape` to close, and restores focus to `menuTriggerRef`.
- **Remaining:** Manual screen-reader pass (NVDA/VoiceOver) and automated axe-core/Lighthouse audit on live domain recommended before final release.
