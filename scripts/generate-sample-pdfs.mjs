import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

await build({
  entryPoints: ["src/lib/reports.ts"],
  outfile: ".prerender/reports-bundle.mjs",
  bundle: true,
  platform: "node",
  packages: "external",
  format: "esm",
});

const { generatePrintableHTMLReport, buildReconciledReportModel } = await import(
  pathToFileURL(path.resolve(".prerender/reports-bundle.mjs")).href
);

const outDir = path.resolve("docs/reports/samples");
fs.mkdirSync(outDir, { recursive: true });

const tiers = [
  { name: "F8", pipelines: 200, activities: 8, gb: 100, nodes: 1, vcores: 8, hours: 12, users: 10, scale: 1 },
  { name: "F32", pipelines: 1000, activities: 10, gb: 250, nodes: 2, vcores: 8, hours: 24, users: 25, scale: 2 },
  { name: "F64", pipelines: 5000, activities: 12, gb: 500, nodes: 4, vcores: 16, hours: 24, users: 50, scale: 2 },
  { name: "F128", pipelines: 12000, activities: 15, gb: 1200, nodes: 8, vcores: 16, hours: 24, users: 120, scale: 2 },
];

const browser = await chromium.launch();
const page = await browser.newPage();

for (const t of tiers) {
  const scenario = {
    id: `sample-${t.name.toLowerCase()}`,
    name: `${t.name} Enterprise Reference Workload`,
    description: `Representative ${t.name} Microsoft Fabric capacity sizing and FinOps assessment.`,
    region: "eastus",
    currency: "USD",
    inputs: {
      regionId: "eastus",
      currencyCode: "USD",
      dataFactoryInput: { monthlyPipelines: t.pipelines, avgActivities: t.activities, dataVolumeGb: t.gb },
      sparkComputeInput: { totalNodes: t.nodes, vCoresPerNode: t.vcores, dailyRuntimeHours: t.hours },
      powerBiInput: { peakConcurrentUsers: t.users, queryComplexityScale: t.scale },
    },
  };
  const model = buildReconciledReportModel(scenario, {
    organization: "Contoso Analytics",
    projectName: `${t.name} Reference Sizing`,
    environment: "Production",
  });
  const html = generatePrintableHTMLReport(scenario, {
    organization: "Contoso Analytics",
    projectName: `${t.name} Reference Sizing`,
    environment: "Production",
  });
  await page.setContent(html, { waitUntil: "load" });
  const pdfPath = path.join(outDir, `fabric-master-${t.name.toLowerCase()}-sample.pdf`);
  await page.pdf({ path: pdfPath, format: "A4", printBackground: true });
  console.log(`Generated ${pdfPath} | SKU=${model.recommendedSkuName} (${model.recommendedSkuCu} CU) | Raw=${model.rawDemandCu} CU | Buffer=${model.safetyBufferCu} CU`);
}

await browser.close();
