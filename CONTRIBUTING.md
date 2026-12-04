# Contributing to Fabric Master

Thank you for helping improve **Fabric Master**, an independent open-source Microsoft Fabric capacity planning, FinOps, and architecture workbench.

## Development Setup

```bash
git clone https://github.com/sabledattatray/fabric-master.git
cd fabric-master
npm install
npm run dev
```

## Verification Before Opening a Pull Request

Run all checks before submitting changes:

```bash
npm run lint
npm run build
npm run test:readiness
npm run test:seo
npm run test:performance
```

## Contribution Standards

- **Technical Accuracy:** Do not invent Microsoft Fabric SKU specifications, CU conversion rates, or Azure regional prices. Cite official Microsoft Learn or Azure pricing documentation.
- **Independent Identity:** Never imply Microsoft endorsement or affiliation.
- **Deterministic Math:** Keep capacity and FinOps formulas centralized in `src/lib/` with unit tests in `tests/readiness.test.ts`.
- **Accessibility & Performance:** Preserve WCAG 2.2 AA contrast, keyboard navigation, and bundle budgets.
