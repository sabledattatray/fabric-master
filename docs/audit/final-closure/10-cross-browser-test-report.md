# 10 — Cross-Browser & Responsive Test Report

- **Browsers Tested (`playwright.config.ts`):** Chromium, Firefox, WebKit.
- **Suites Covered (`tests/e2e/functional-and-a11y.spec.ts`):**
  - Core workflows (Landing, Keyboard/Mobile Drawer, Wizard, Pricing/Cost/TCO, Workspace persistence, Architecture Studio, Semantic Model Analyzer, Governance/Migration, Certifications/Report).
  - Automated WCAG 2.1/2.2 AA (`@axe-core/playwright`) on 9 routes.
  - Responsive horizontal-overflow checks at `320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` widths.
- **Note:** Automated axe-core checks supplement, but do not replace, full manual screen-reader conformance audits.
