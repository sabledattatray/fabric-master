# Export Validation Report (`docs/verification/EXPORT-VALIDATION.md`)

**Date:** 2026-12-04

| Format | Generator Function | Verification Method | Result |
| :--- | :--- | :--- | :--- |
| **HTML / Print PDF** | `generatePrintableHTMLReport` (`src/lib/reports.ts`) | `tests/readiness.test.ts` parity & HTML/XSS escape tests | **Verified** |
| **CSV** | `generateScenarioReportCSV` (`src/lib/reports.ts`) | `tests/readiness.test.ts` header parity + `=CMD\|...` formula-injection prefix test (`'=CMD`) | **Verified** |
| **JSON** | `exportScenarioAsJSON` / `importScenarioFromJSON` | Zod `ScenarioSchema` roundtrip + 512 KB size limit test | **Verified** |
| **Markdown Brief** | `generateMarkdownDecisionBrief` (`src/lib/reports.ts`) | `tests/readiness.test.ts` heading & content assertion | **Verified** |
| **Azure Bicep** | `generateBicepTemplate` (`src/lib/reports.ts`) | `tests/readiness.test.ts` (`Microsoft.Fabric/capacities@2023-11-01` assertion); illustrative template only (not run against `az bicep build` locally) | **Partially Verified** |
| **Terraform HCL** | `generateTerraformTemplate` (`src/lib/reports.ts`) | `tests/readiness.test.ts` (`azapi_resource` assertion); illustrative template only (not run against `terraform validate` locally) | **Partially Verified** |
| **SVG** | `generateArchitectureSVG` (`src/lib/architecture-svg.ts`) | Exported from `ArchitecturePlanner.tsx`; visual render verified | **Verified** |
