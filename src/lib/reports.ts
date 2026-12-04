/**
 * Fabric Master v5.0.2 - Enterprise Decision Report Generator
 *
 * Generates multi-format, reconciled engineering decision reports:
 * - Print-ready HTML & PDF template (A4/Letter, 4 structured pages, pure SVG charts,
 *   page break controls, configurable metadata, selectable text).
 * - Exact mathematical parity with calculateCapacity() and calculateReservationEconomics().
 * - Tabular CSV export, Markdown brief, Azure Bicep & Terraform IaC templates.
 */

import { Scenario } from "../types";
import { calculateCapacity } from "./calculator";
import {
  calculateReservationEconomics,
  SUPPORTED_CURRENCIES,
  REGIONAL_PRICING_CATALOG
} from "./pricing";
import { BUILD_INFO } from "./buildInfo";

export interface ReportOptions {
  projectName?: string;
  preparedBy?: string;
  organization?: string;
  environment?: string;
  assessmentDate?: string;
  includeArchitectureDiagram?: boolean;
  targetSkuCuOverride?: number;
  targetSkuNameOverride?: string;
}

export const REPORT_METHODOLOGY_VERSION = "5.0.2";
export const PRICING_DATASET_VERSION = "2026-10";
export const REPORT_DISCLAIMER_TEXT =
  "Fabric Master is an independent, open-source engineering tool and is not affiliated with or endorsed by Microsoft. Capacity recommendations and pricing estimates are based on supplied inputs and documented assumptions. Validate recommendations against actual workload telemetry, official Microsoft documentation and applicable commercial pricing before making purchasing decisions.";

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export interface ReconciledReportModel {
  reportId: string;
  generatedAt: string;
  assessmentDate: string;
  appVersion: string;
  engineVersion: string;
  pricingDatasetVersion: string;
  environment: string;
  preparedBy: string;
  regionId: string;
  regionName: string;
  currencyCode: string;
  currencySymbol: string;
  dataFactoryCu: number;
  sparkCu: number;
  powerBiCu: number;
  backgroundCu: number;
  interactiveCu: number;
  rawDemandCu: number;
  safetyBufferCu: number;
  adjustedDemandCu: number;
  recommendedSkuName: string;
  recommendedSkuCu: number;
  costOptimizedSkuName: string;
  costOptimizedSkuCu: number;
  remainingCapacityCu: number;
  rawRemainingCapacityCu: number;
  adjustedRemainingCapacityCu: number;
  utilizationPercent: number;
  rawUtilizationPercent: number;
  adjustedUtilizationPercent: number;
  effectiveSavingsPercent: number;
  publishedRiDiscountPercent: number;
  modelHeuristicScore: number;
  estimatedHeadroomScore: number;
  finopsAlignmentScore: number;
  growthM6Cu: number;
  growthM12Cu: number;
  growthM24Cu: number;
  planningM6Cu: number;
  planningM12Cu: number;
  planningM24Cu: number;
  exceedsThresholdLabel: string;
  rawExceedsThresholdLabel: string;
  planningExceedsThresholdLabel: string;
  nextSkuName: string;
  nextSkuCu: number | null;
  additionalMonthlyCostUSD: number;
}

const ALL_FABRIC_SKUS = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048];

export function buildReconciledReportModel(
  scenario: Scenario,
  options: ReportOptions = {}
): ReconciledReportModel {
  const regionId = scenario.region || scenario.inputs.regionId || "eastus";
  const currencyCode = scenario.currency || scenario.inputs.currencyCode || "USD";
  const currDef = SUPPORTED_CURRENCIES[currencyCode] || SUPPORTED_CURRENCIES.USD;
  const regionInfo = REGIONAL_PRICING_CATALOG[regionId] || REGIONAL_PRICING_CATALOG.eastus;

  // Always recompute deterministically from inputs so breakdown & totals reconcile 100%
  const evalResult = calculateCapacity(scenario.inputs);
  const safeSku = options.targetSkuNameOverride || evalResult.targetSkuRecommendation.safeSkuName || "F2";
  const safeSkuCu = options.targetSkuCuOverride || evalResult.targetSkuRecommendation.safeSkuCu || 2;
  const costSku = evalResult.targetSkuRecommendation.costOptimizedSkuName || "F2";
  const costSkuCu = evalResult.targetSkuRecommendation.costOptimizedSkuCu || 2;

  const wb = evalResult.workloadBreakdown;
  const dataFactoryCu = wb?.dataFactoryCu ?? 0;
  const sparkCu = wb?.sparkCu ?? 0;
  const powerBiCu = wb?.powerBiCu ?? 0;
  const backgroundCu = wb?.backgroundCu ?? Number((dataFactoryCu + sparkCu).toFixed(2));
  const interactiveCu = wb?.interactiveCu ?? powerBiCu;
  const rawDemandCu = wb?.rawDemandCu ?? evalResult.calculatedCuBaseline;
  const safetyBufferCu = wb?.safetyBufferCu ?? Number((rawDemandCu * 0.5).toFixed(2));
  const adjustedDemandCu = wb?.adjustedDemandCu ?? Number((rawDemandCu + safetyBufferCu).toFixed(2));

  const rawRemainingCapacityCu = Math.max(0, Number((safeSkuCu - rawDemandCu).toFixed(2)));
  const adjustedRemainingCapacityCu = Math.max(0, Number((safeSkuCu - adjustedDemandCu).toFixed(2)));
  const remainingCapacityCu = rawRemainingCapacityCu;
  const rawUtilizationPercent = safeSkuCu > 0 ? Number(((rawDemandCu / safeSkuCu) * 100).toFixed(2)) : 0;
  const adjustedUtilizationPercent = safeSkuCu > 0 ? Number(((adjustedDemandCu / safeSkuCu) * 100).toFixed(2)) : 0;
  const utilizationPercent = Math.min(100, Math.round(rawUtilizationPercent));

  const riskPct = evalResult.throttlingAnalysis.optimizedTierRiskPercentage;
  const modelHeuristicScore = Math.max(0, Math.round(100 - riskPct * 0.5));
  const estimatedHeadroomScore = Math.max(0, Math.round(100 - riskPct));
  const finopsAlignmentScore = Math.round(
    utilizationPercent > 80
      ? Math.max(0, 100 - (utilizationPercent - 80))
      : utilizationPercent + (80 - utilizationPercent) * 0.5
  );

  // Unified deterministic illustrative growth curve (+20% @ 6m, +50% @ 12m, +100% @ 24m)
  const growthM6Cu = Number((rawDemandCu * 1.2).toFixed(2));
  const growthM12Cu = Number((rawDemandCu * 1.5).toFixed(2));
  const growthM24Cu = Number((rawDemandCu * 2.0).toFixed(2));
  const planningM6Cu = Number((adjustedDemandCu * 1.2).toFixed(2));
  const planningM12Cu = Number((adjustedDemandCu * 1.5).toFixed(2));
  const planningM24Cu = Number((adjustedDemandCu * 2.0).toFixed(2));

  const now = new Date();
  const findHorizon = (m6: number, m12: number, m24: number) => {
    if (m6 > safeSkuCu) {
      const d = new Date(now);
      d.setMonth(d.getMonth() + 6);
      return `${d.toLocaleDateString("en-US", { month: "long", year: "numeric" })} (~6 months)`;
    }
    if (m12 > safeSkuCu) {
      const d = new Date(now);
      d.setFullYear(d.getFullYear() + 1);
      return `${d.toLocaleDateString("en-US", { month: "long", year: "numeric" })} (~12 months)`;
    }
    if (m24 > safeSkuCu) {
      const d = new Date(now);
      d.setFullYear(d.getFullYear() + 2);
      return `${d.toLocaleDateString("en-US", { month: "long", year: "numeric" })} (~24 months)`;
    }
    return "Beyond 24 months (under +100% illustrative growth)";
  };
  const rawExceedsThresholdLabel = findHorizon(growthM6Cu, growthM12Cu, growthM24Cu);
  const planningExceedsThresholdLabel = findHorizon(planningM6Cu, planningM12Cu, planningM24Cu);
  const exceedsThresholdLabel = rawExceedsThresholdLabel;

  const idx = ALL_FABRIC_SKUS.indexOf(safeSkuCu);
  const nextSkuCu = idx >= 0 && idx < ALL_FABRIC_SKUS.length - 1 ? ALL_FABRIC_SKUS[idx + 1] : null;
  const nextSkuName = nextSkuCu ? `F${nextSkuCu}` : "Custom Multi-Capacity";
  const currentEcon = calculateReservationEconomics(safeSkuCu, regionId, currencyCode, 730);
  const nextEcon = nextSkuCu ? calculateReservationEconomics(nextSkuCu, regionId, currencyCode, 730) : null;
  const additionalMonthlyCostUSD = nextEcon
    ? Number((nextEcon.monthlyReservedCommitmentUSD - currentEcon.monthlyReservedCommitmentUSD).toFixed(2))
    : 0;
  const effectiveSavingsPercent =
    currentEcon.annualPaygUSD > 0
      ? Number(
          (
            ((currentEcon.annualPaygUSD - currentEcon.annualReservedCommitmentUSD) /
              currentEcon.annualPaygUSD) *
            100
          ).toFixed(2)
        )
      : 0;
  const publishedRiDiscountPercent = 40.56;

  const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, "");
  const randomSuffix = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "X");
  const reportId = `FM-RPT-${dateStamp}-${randomSuffix}`;

  return {
    reportId,
    generatedAt: now.toISOString(),
    assessmentDate:
      options.assessmentDate ||
      now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
    appVersion: BUILD_INFO.appVersion,
    engineVersion: BUILD_INFO.calculationEngineVersion,
    pricingDatasetVersion: PRICING_DATASET_VERSION,
    environment: options.environment || "Production",
    preparedBy: options.preparedBy || "Self-Service Assessment (Generated via Fabric Master)",
    regionId,
    regionName: regionInfo.name,
    currencyCode,
    currencySymbol: currDef.symbol,
    dataFactoryCu,
    sparkCu,
    powerBiCu,
    backgroundCu,
    interactiveCu,
    rawDemandCu,
    safetyBufferCu,
    adjustedDemandCu,
    recommendedSkuName: safeSku,
    recommendedSkuCu: safeSkuCu,
    costOptimizedSkuName: costSku,
    costOptimizedSkuCu: costSkuCu,
    remainingCapacityCu,
    rawRemainingCapacityCu,
    adjustedRemainingCapacityCu,
    utilizationPercent,
    rawUtilizationPercent,
    adjustedUtilizationPercent,
    effectiveSavingsPercent,
    publishedRiDiscountPercent,
    modelHeuristicScore,
    estimatedHeadroomScore,
    finopsAlignmentScore,
    growthM6Cu,
    growthM12Cu,
    growthM24Cu,
    planningM6Cu,
    planningM12Cu,
    planningM24Cu,
    exceedsThresholdLabel,
    rawExceedsThresholdLabel,
    planningExceedsThresholdLabel,
    nextSkuName,
    nextSkuCu,
    additionalMonthlyCostUSD,
  };
}

export function renderCapacityAllocationDonutSvg(model: ReconciledReportModel): string {
  const r = 50;
  const c = 2 * Math.PI * r;
  const sku = Math.max(0.01, model.recommendedSkuCu);
  const rawCu = Math.min(sku, Math.max(0, model.rawDemandCu));
  const bufferCu = Math.min(Math.max(0, sku - rawCu), Math.max(0, model.safetyBufferCu));
  const remCu = Math.max(0, sku - rawCu - bufferCu);

  const rawLen = (rawCu / sku) * c;
  const bufLen = (bufferCu / sku) * c;
  const remLen = Math.max(0, c - rawLen - bufLen);

  const bufPct = ((bufferCu / sku) * 100).toFixed(2);
  const remPct = ((remCu / sku) * 100).toFixed(2);

  return `<svg width="100%" viewBox="0 0 385 156" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Capacity allocation donut chart">
    <circle cx="72" cy="78" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="19" />
    <circle cx="72" cy="78" r="${r}" fill="none" stroke="#0284c7" stroke-width="19" stroke-dasharray="${rawLen.toFixed(2)} ${(c - rawLen).toFixed(2)}" stroke-dashoffset="0" transform="rotate(-90 72 78)" />
    <circle cx="72" cy="78" r="${r}" fill="none" stroke="#f59e0b" stroke-width="19" stroke-dasharray="${bufLen.toFixed(2)} ${(c - bufLen).toFixed(2)}" stroke-dashoffset="${(-rawLen).toFixed(2)}" transform="rotate(-90 72 78)" />
    <circle cx="72" cy="78" r="${r}" fill="none" stroke="#16a34a" stroke-width="19" stroke-dasharray="${remLen.toFixed(2)} ${(c - remLen).toFixed(2)}" stroke-dashoffset="${(-(rawLen + bufLen)).toFixed(2)}" transform="rotate(-90 72 78)" />
    <text x="72" y="73" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">${model.rawUtilizationPercent.toFixed(2)}%</text>
    <text x="72" y="86" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">Raw Utilized</text>
    <text x="72" y="98" text-anchor="middle" font-size="8" font-weight="600" fill="#b45309">${model.adjustedUtilizationPercent.toFixed(2)}% Plan</text>

    <rect x="144" y="20" width="11" height="11" rx="2" fill="#0284c7" />
    <text x="161" y="29" font-size="9.5" fill="#0f172a" font-weight="700">Raw Workload: ${model.rawDemandCu.toFixed(2)} CU (${model.rawUtilizationPercent.toFixed(2)}%)</text>

    <rect x="144" y="45" width="11" height="11" rx="2" fill="#f59e0b" />
    <text x="161" y="54" font-size="9.5" fill="#92400e" font-weight="700">Safety Buffer: ${bufferCu < model.safetyBufferCu ? `${bufferCu.toFixed(2)} CU (${bufPct}%, target +${model.safetyBufferCu.toFixed(2)})` : `${model.safetyBufferCu.toFixed(2)} CU (${bufPct}%)`}</text>

    <rect x="144" y="70" width="11" height="11" rx="2" fill="#16a34a" />
    <text x="161" y="79" font-size="9.5" fill="#166534" font-weight="700">Unallocated: ${model.adjustedRemainingCapacityCu.toFixed(2)} CU (${remPct}%)</text>

    <line x1="144" y1="95" x2="375" y2="95" stroke="#cbd5e1" stroke-width="1" />
    <text x="144" y="111" font-size="9" fill="#334155" font-weight="700">Total ${model.recommendedSkuName}: ${model.recommendedSkuCu.toFixed(2)} CU (100.00%)</text>
    <text x="144" y="127" font-size="8.5" fill="#64748b">Raw Remaining (pre-buffer): ${model.rawRemainingCapacityCu.toFixed(2)} CU</text>
    <text x="144" y="141" font-size="8.5" fill="#64748b">Adjusted Demand Target: ${model.adjustedDemandCu.toFixed(2)} CU</text>
  </svg>`;
}

export function renderWorkloadBarSvg(model: ReconciledReportModel): string {
  const maxVal = Math.max(model.dataFactoryCu, model.sparkCu, model.powerBiCu, 1);
  const axisMax = Math.max(Math.ceil(maxVal / 5) * 5, maxVal * 1.05);
  const rawTotal = Math.max(0.01, model.rawDemandCu);
  const chartX = 128;
  const chartW = 190;
  const rows = [
    { label: "Data Factory (24h)", val: model.dataFactoryCu, color: "#0284c7" },
    { label: "Spark Compute (24h)", val: model.sparkCu, color: "#16a34a" },
    { label: "Power BI (5m)", val: model.powerBiCu, color: "#7c3aed" },
  ];
  const gridTicks = [0, 0.5, 1]
    .map((f) => {
      const gx = chartX + Math.round(f * chartW);
      const val = (f * axisMax).toFixed(0);
      return `<line x1="${gx}" y1="12" x2="${gx}" y2="110" stroke="#e2e8f0" stroke-width="1" />
      <text x="${gx}" y="123" text-anchor="middle" font-size="8" fill="#64748b">${val} CU</text>`;
    })
    .join("");
  const bars = rows
    .map((row, i) => {
      const y = 18 + i * 31;
      const w = Math.max(4, Math.round((row.val / axisMax) * chartW));
      const sharePct = ((row.val / rawTotal) * 100).toFixed(1);
      return `<text x="4" y="${y + 13}" font-size="9.5" fill="#1e293b" font-weight="700">${row.label}</text>
      <rect x="${chartX}" y="${y}" width="${w}" height="18" rx="3" fill="${row.color}" />
      <text x="${chartX + w + 6}" y="${y + 13}" font-size="9" fill="#0f172a" font-family="monospace" font-weight="600">${row.val.toFixed(2)} CU (${sharePct}%)</text>`;
    })
    .join("");
  return `<svg width="100%" viewBox="0 0 430 154" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Workload contribution bar chart">
    ${gridTicks}
    ${bars}
    <line x1="4" y1="131" x2="424" y2="131" stroke="#cbd5e1" stroke-width="1" />
    <text x="4" y="145" font-size="8.5" fill="#334155" font-weight="600">Raw Subtotal: ${model.rawDemandCu.toFixed(2)} CU (100%) · +50% Safety Buffer: +${model.safetyBufferCu.toFixed(2)} CU · Adjusted: ${model.adjustedDemandCu.toFixed(2)} CU</text>
  </svg>`;
}

export function renderPaygVsReservedSvg(annualPayg: string, annualRes: string, paygNum: number, resNum: number): string {
  const maxVal = Math.max(paygNum, resNum, 1);
  const barAreaW = 280;
  const paygW = Math.max(16, Math.round((paygNum / maxVal) * barAreaW));
  const resW = Math.max(16, Math.round((resNum / maxVal) * barAreaW));
  const savPct = paygNum > 0 ? (((paygNum - resNum) / paygNum) * 100).toFixed(2) : "0.00";
  return `<svg width="100%" viewBox="0 0 560 82" style="max-width:100%;height:auto;display:block;" role="img" aria-label="PAYG versus 1-year reserved annual cost comparison">
    <text x="4" y="21" font-size="10" fill="#334155" font-weight="700">PAYG (730h/mo)</text>
    <rect x="112" y="7" width="${paygW}" height="20" rx="4" fill="#64748b" />
    <text x="${120 + paygW}" y="21" font-size="10" fill="#0f172a" font-family="monospace" font-weight="700">${escapeHtml(annualPayg)} / yr</text>

    <text x="4" y="51" font-size="10" fill="#166534" font-weight="700">1-Yr Reserved</text>
    <rect x="112" y="37" width="${resW}" height="20" rx="4" fill="#16a34a" />
    <text x="${120 + resW}" y="51" font-size="10" fill="#166534" font-family="monospace" font-weight="800">${escapeHtml(annualRes)} / yr (-${savPct}%)</text>

    <text x="4" y="74" font-size="8.5" fill="#64748b">Annual compute at 730 hrs/mo continuous operation (excludes taxes, OneLake storage, BCDR &amp; egress).</text>
  </svg>`;
}

export function renderGrowthForecastSvg(model: ReconciledReportModel): string {
  // Proportional time scale: 0, 6, 12, 24 months (105px per 6 months)
  const pts = [
    { label: "0 mo (Today)", raw: model.rawDemandCu, plan: model.adjustedDemandCu, x: 64 },
    { label: "6 mo (+20%)", raw: model.growthM6Cu, plan: model.planningM6Cu, x: 169 },
    { label: "12 mo (+50%)", raw: model.growthM12Cu, plan: model.planningM12Cu, x: 274 },
    { label: "24 mo (+100%)", raw: model.growthM24Cu, plan: model.planningM24Cu, x: 484 },
  ];
  const maxY = Math.max(model.recommendedSkuCu * 1.18, model.planningM24Cu * 1.14, 4);
  const plotTop = 24;
  const plotBottom = 122;
  const plotH = plotBottom - plotTop;
  const toY = (v: number) => Math.round(plotBottom - (v / maxY) * plotH);
  const skuY = toY(model.recommendedSkuCu);
  const rawPoly = pts.map((p) => `${p.x},${toY(p.raw)}`).join(" ");
  const planPoly = pts.map((p) => `${p.x},${toY(p.plan)}`).join(" ");

  const yTicks = [0, 0.5, 1]
    .map((f) => {
      const val = maxY * f;
      const gy = toY(val);
      return `<line x1="50" y1="${gy}" x2="520" y2="${gy}" stroke="#e2e8f0" stroke-width="1" />
      <text x="44" y="${gy + 3}" text-anchor="end" font-size="8.5" fill="#64748b">${Math.round(val)}</text>`;
    })
    .join("");

  const circles = pts
    .map((p) => {
      const ry = toY(p.raw);
      const py = toY(p.plan);
      const rawLabelY = Math.min(plotBottom - 3, ry + 13);
      const planLabelY = Math.max(plotTop + 8, py - 7);
      return `<circle cx="${p.x}" cy="${ry}" r="4" fill="#0284c7" />
      <circle cx="${p.x}" cy="${py}" r="4" fill="#d97706" />
      <text x="${p.x}" y="${rawLabelY}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0284c7">${p.raw.toFixed(1)}</text>
      <text x="${p.x}" y="${planLabelY}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">${p.plan.toFixed(1)}</text>
      <text x="${p.x}" y="140" text-anchor="middle" font-size="8.5" fill="#334155" font-weight="600">${p.label}</text>`;
    })
    .join("");

  const labelPillY = Math.max(16, skuY - 15);
  return `<svg width="100%" viewBox="0 0 560 150" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Capacity growth forecast line chart with SKU threshold">
    ${yTicks}
    <text x="12" y="76" text-anchor="middle" font-size="8.5" fill="#64748b" transform="rotate(-90 12 76)">Capacity Units (CU)</text>
    <line x1="50" y1="${skuY}" x2="520" y2="${skuY}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3" />
    <polyline fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 2" points="${planPoly}" />
    <polyline fill="none" stroke="#0284c7" stroke-width="2.6" points="${rawPoly}" />
    <rect x="304" y="${labelPillY}" width="150" height="13" rx="3" fill="#ffffff" fill-opacity="0.96" />
    <text x="379" y="${labelPillY + 9.5}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">${model.recommendedSkuName} Threshold (${model.recommendedSkuCu} CU)</text>
    ${circles}
    <text x="54" y="14" font-size="8.5" fill="#0284c7" font-weight="700">— Raw Demand (CU)</text>
    <text x="168" y="14" font-size="8.5" fill="#b45309" font-weight="700">-- Adjusted (+50% Planning Buffer)</text>
    <text x="360" y="14" font-size="8" fill="#64748b">Linear interpolation between checkpoints</text>
  </svg>`;
}

export function generatePrintableHTMLReport(
  scenario: Scenario,
  options: ReportOptions = {}
): string {
  const projectName = escapeHtml(options.projectName || "Enterprise Microsoft Fabric Initiative");
  const organization = escapeHtml(options.organization || "Enterprise Data Platform");
  const scenarioName = escapeHtml(scenario.name || "Untitled Scenario");
  const scenarioDescription = escapeHtml(
    scenario.description ||
      "Comprehensive workload capacity sizing, Azure regional pricing model, reservation breakeven analysis, and multi-tier Fabric architecture specification."
  );

  const model = buildReconciledReportModel(scenario, options);
  const currDef = SUPPORTED_CURRENCIES[model.currencyCode] || SUPPORTED_CURRENCIES.USD;
  const regionInfo = REGIONAL_PRICING_CATALOG[model.regionId] || REGIONAL_PRICING_CATALOG.eastus;
  const evalResult = calculateCapacity(scenario.inputs);
  const economics = calculateReservationEconomics(model.recommendedSkuCu, model.regionId, model.currencyCode, 730);
  const lowerEcon = calculateReservationEconomics(evalResult.alternatives.lowerCostCu || 2, model.regionId, model.currencyCode, 730);
  const optEcon = calculateReservationEconomics(model.costOptimizedSkuCu, model.regionId, model.currencyCode, 730);
  const nextEcon = model.nextSkuCu ? calculateReservationEconomics(model.nextSkuCu, model.regionId, model.currencyCode, 730) : null;

  const annualPaygStr = currDef.format(economics.annualPaygUSD);
  const annualResStr = currDef.format(economics.annualReservedCommitmentUSD);
  const annualSavStr = currDef.format(economics.effectiveSavingsUSD * 12);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${scenarioName} - Fabric Master Engineering Decision Report</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 13mm 15mm 13mm;
      @bottom-right { content: "Page " counter(page) " of " counter(pages); font-size: 7.5pt; color: #64748b; }
      @bottom-left { content: "Fabric Master | ${model.reportId} | v${model.appVersion}"; font-size: 7.5pt; color: #64748b; }
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Segoe UI", system-ui, sans-serif; color: #0f172a; background: #ffffff; line-height: 1.42; font-size: 9pt; }
    .page { padding: 0; width: 100%; position: relative; }
    .page-break { page-break-after: always; break-after: page; height: 0; }
    @media print {
      body { background: #ffffff; color: #000000; }
      .no-print { display: none !important; }
      h2, h3 { page-break-after: avoid; break-after: avoid; }
      table, .chart-card, .disclaimer-box, .kpi-grid, .action-card { page-break-inside: avoid; break-inside: avoid; }
    }
    .screen-action-bar { background: #0f172a; color: #ffffff; padding: 10px 20px; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 1000; }
    .screen-action-bar button { background: #0284c7; color: #ffffff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 13px; }
    .report-container { max-width: 210mm; margin: 0 auto; padding: 14px 0; }
    h1 { font-size: 21pt; font-weight: 800; color: #0f172a; margin-bottom: 6pt; }
    h2 { font-size: 13pt; font-weight: 700; color: #0f172a; margin: 10pt 0 6pt 0; border-bottom: 2px solid #cbd5e1; padding-bottom: 3pt; }
    h3 { font-size: 10.5pt; font-weight: 700; color: #1e293b; margin: 8pt 0 4pt 0; }
    p { margin-bottom: 6pt; color: #334155; }
    .badge { display: inline-block; padding: 2pt 6pt; border-radius: 4pt; font-size: 7.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4pt; }
    .badge-blue { background: #dbeafe; color: #1e40af; }
    table { width: 100%; border-collapse: collapse; margin: 6pt 0 10pt 0; font-size: 8.8pt; }
    th, td { padding: 5pt 7pt; text-align: left; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; font-weight: 700; color: #475569; text-transform: uppercase; font-size: 7.5pt; }
    .num { text-align: right; font-family: monospace; font-weight: 600; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8pt; margin: 8pt 0 12pt 0; }
    .kpi-box { border: 1px solid #cbd5e1; border-radius: 6pt; padding: 7pt 9pt; background: #f8fafc; }
    .kpi-label { font-size: 7.5pt; color: #64748b; font-weight: 700; text-transform: uppercase; }
    .kpi-value { font-size: 14pt; font-weight: 800; color: #0f172a; margin-top: 2pt; }
    .kpi-sub { font-size: 7.5pt; color: #64748b; margin-top: 2pt; }
    .chart-grid { display: grid; grid-template-columns: 1fr 1.35fr; gap: 10pt; margin: 8pt 0 12pt 0; }
    .chart-card { border: 1px solid #e2e8f0; border-radius: 6pt; padding: 8pt; background: #ffffff; }
    .disclaimer-box { background: #f8fafc; border-left: 3px solid #0284c7; padding: 8pt 10pt; font-size: 8pt; color: #334155; margin-top: 10pt; }
    .footer-note { position: absolute; bottom: 0; left: 0; right: 0; display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 5pt; font-size: 7.5pt; color: #64748b; }
  </style>
</head>
<body>
  <div class="screen-action-bar no-print">
    <div><strong>Fabric Master v${model.appVersion}</strong> · Enterprise Capacity & FinOps Report (${model.reportId})</div>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>

  <div class="report-container">
    <!-- PAGE 1: EXECUTIVE SUMMARY -->
    <div class="page">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #0284c7; padding-bottom:8pt; margin-bottom:12pt;">
        <div>
          <div style="font-size:15pt; font-weight:800; color:#0f172a;">FABRIC MASTER</div>
          <div style="font-size:7.5pt; color:#64748b; text-transform:uppercase; letter-spacing:0.8pt;">Capacity Sizing & Cost Optimization Report</div>
        </div>
        <span class="badge badge-blue">v${REPORT_METHODOLOGY_VERSION} · ${model.reportId}</span>
      </div>

      <h1>${scenarioName}</h1>
      <p>${scenarioDescription}</p>

      <table>
        <tbody>
          <tr><td style="width:24%; font-weight:700; color:#475569;">Client / Organization</td><td>${organization} — ${projectName}</td><td style="width:22%; font-weight:700; color:#475569;">Assessment Date</td><td>${escapeHtml(model.assessmentDate)}</td></tr>
          <tr><td style="font-weight:700; color:#475569;">Environment</td><td>${escapeHtml(model.environment)}</td><td style="font-weight:700; color:#475569;">Azure Region / Currency</td><td>${escapeHtml(model.regionName)} (${model.regionId}) · ${model.currencyCode}</td></tr>
          <tr><td style="font-weight:700; color:#475569;">Prepared By</td><td>${escapeHtml(model.preparedBy)}</td><td style="font-weight:700; color:#475569;">Engine / Pricing</td><td>Engine v${model.engineVersion} · Dataset ${model.pricingDatasetVersion}</td></tr>
        </tbody>
      </table>

      <div class="kpi-grid">
        <div class="kpi-box">
          <div class="kpi-label">Recommended SKU</div>
          <div class="kpi-value" style="color:#0284c7;">${model.recommendedSkuName}</div>
          <div class="kpi-sub">${model.recommendedSkuCu} CUs (incl. 50% headroom)</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Raw / Adjusted Util.</div>
          <div class="kpi-value">${model.rawUtilizationPercent.toFixed(2)}%</div>
          <div class="kpi-sub">Adjusted (+50%): ${model.adjustedUtilizationPercent.toFixed(2)}%</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Remaining Capacity</div>
          <div class="kpi-value" style="color:#166534;">${model.rawRemainingCapacityCu.toFixed(2)} CU</div>
          <div class="kpi-sub">Post-buffer: ${model.adjustedRemainingCapacityCu.toFixed(2)} CU</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Est. 1-Yr Reserved</div>
          <div class="kpi-value">${currDef.format(economics.monthlyReservedCommitmentUSD)}</div>
          <div class="kpi-sub">per month (730h commitment)</div>
        </div>
      </div>

      <h2>Executive Recommendation & Key Assumptions</h2>
      <p>
        For the specified workload profile (<strong>${model.rawDemandCu} CUs</strong> raw demand: ${model.backgroundCu} CUs 24-hour smoothed background + ${model.interactiveCu} CUs 5-minute interactive), applying a <strong>50% planning headroom margin</strong> (+${model.safetyBufferCu} CUs) yields an adjusted demand target of <strong>${model.adjustedDemandCu} CUs</strong>. Provisioning <strong>${model.recommendedSkuName} (${model.recommendedSkuCu} CUs)</strong> leaves <strong>${model.remainingCapacityCu} CUs</strong> (${100 - model.utilizationPercent}%) estimated headroom.
      </p>
      <table>
        <thead><tr><th>Planning Assumption</th><th>Value</th><th>Scope & Governance Note</th></tr></thead>
        <tbody>
          <tr><td>Monthly Operating Basis</td><td class="num">730 hours/mo</td><td>Standard Azure monthly continuous calculation</td></tr>
          <tr><td>Smoothing Windows</td><td class="num">24h / 5m</td><td>Background ETL smoothed 24h; Power BI interactive 5m</td></tr>
          <tr><td>1-Year Reservation Discount</td><td class="num">${model.effectiveSavingsPercent.toFixed(2)}%</td><td>Effective annual savings (${currDef.format(economics.monthlyReservedCommitmentUSD)}/mo; published RI rate ${model.publishedRiDiscountPercent.toFixed(2)}%; break-even ~${economics.breakEvenOperatingHoursPerMonth}h/mo)</td></tr>
          <tr><td>Excluded Cost Categories</td><td class="num">Separate</td><td>Taxes, OneLake storage (~$0.023/GB/mo), BCDR, network egress, Power BI Pro/PPU</td></tr>
        </tbody>
      </table>

      <div class="action-card" style="border:1px solid #cbd5e1; border-radius:6pt; padding:8pt 10pt; background:#f8fafc; margin-top:8pt;">
        <h3 style="margin-top:0;">Dynamic Next-Action Summary</h3>
        <ul style="padding-left:14pt; margin:4pt 0 0 0; font-size:8.5pt; color:#334155;">
          <li><strong>Capacity Provisioning:</strong> Provision <strong>${model.recommendedSkuName} (${model.recommendedSkuCu} CUs)</strong> in ${escapeHtml(model.regionName)} (${model.rawUtilizationPercent.toFixed(2)}% raw / ${model.adjustedUtilizationPercent.toFixed(2)}% planned utilization).</li>
          <li><strong>Commercial Optimization:</strong> 1-Year Reservation reduces annual compute from ${annualPaygStr} to ${annualResStr} (saving <strong>${annualSavStr}/yr</strong>, ${model.effectiveSavingsPercent.toFixed(2)}%).</li>
          <li><strong>Governance &amp; Scaling:</strong> Planning horizon (${escapeHtml(model.planningExceedsThresholdLabel)}); monitor smoothing via Fabric Capacity Metrics App before scaling to ${model.nextSkuName}.</li>
        </ul>
      </div>

      <div class="disclaimer-box">
        <strong>Independent Project Disclaimer:</strong> ${REPORT_DISCLAIMER_TEXT}
      </div>
    </div>

    <div class="page-break"></div>

    <!-- PAGE 2: ENGINEERING ASSESSMENT -->
    <div class="page">
      <h2>2. Reconciled Engineering Workload Assessment</h2>
      <p>Every displayed component reconciles directly to the centralized calculation engine (rounding tolerance &le; 0.02 CU).</p>
      <table>
        <thead>
          <tr><th>Workload / Adjustment Layer</th><th>Input Parameters</th><th>Smoothing Window</th><th class="num">Capacity (CU)</th></tr>
        </thead>
        <tbody>
          <tr><td>Data Factory Ingestion (Background)</td><td>${scenario.inputs.dataFactoryInput.monthlyPipelines.toLocaleString()} pipelines/mo · ${scenario.inputs.dataFactoryInput.avgActivities} activities · ${scenario.inputs.dataFactoryInput.dataVolumeGb} GB</td><td>24-Hour Background</td><td class="num">${model.dataFactoryCu.toFixed(2)} CU</td></tr>
          <tr><td>Spark Compute Pools (Background)</td><td>${scenario.inputs.sparkComputeInput.totalNodes} nodes &times; ${scenario.inputs.sparkComputeInput.vCoresPerNode} vCores · ${scenario.inputs.sparkComputeInput.dailyRuntimeHours}h/day</td><td>24-Hour Background</td><td class="num">${model.sparkCu.toFixed(2)} CU</td></tr>
          <tr><td>Power BI Concurrency (Interactive)</td><td>${scenario.inputs.powerBiInput.peakConcurrentUsers.toLocaleString()} concurrent users · Scale ${scenario.inputs.powerBiInput.queryComplexityScale}/5</td><td>5-Minute Interactive</td><td class="num">${model.powerBiCu.toFixed(2)} CU</td></tr>
          <tr style="background:#eff6ff; font-weight:700;"><td colspan="3">Raw Workload Demand Subtotal (Background ${model.backgroundCu.toFixed(2)} CU + Interactive ${model.interactiveCu.toFixed(2)} CU)</td><td class="num">${model.rawDemandCu.toFixed(2)} CU</td></tr>
          <tr><td colspan="3">Safety Headroom Buffer (+50% Planning Margin)</td><td class="num">+${model.safetyBufferCu.toFixed(2)} CU</td></tr>
          <tr style="background:#f8fafc; font-weight:700;"><td colspan="3">Adjusted Demand Target (Raw + Safety Buffer)</td><td class="num">${model.adjustedDemandCu.toFixed(2)} CU</td></tr>
          <tr style="background:#dcfce7; font-weight:700;"><td colspan="3">Recommended Capacity (${model.recommendedSkuName}) · Raw ${model.rawUtilizationPercent.toFixed(2)}% (${model.rawRemainingCapacityCu.toFixed(2)} CU rem.) · Adjusted ${model.adjustedUtilizationPercent.toFixed(2)}% (${model.adjustedRemainingCapacityCu.toFixed(2)} CU rem.)</td><td class="num">${model.recommendedSkuCu.toFixed(2)} CU</td></tr>
        </tbody>
      </table>

      <div class="chart-grid" style="grid-template-columns: 1fr 1.12fr;">
        <div class="chart-card">
          <h3>Capacity Allocation</h3>
          ${renderCapacityAllocationDonutSvg(model)}
        </div>
        <div class="chart-card">
          <h3>Workload Contribution</h3>
          ${renderWorkloadBarSvg(model)}
        </div>
      </div>

      <h3>Alternative SKU Comparison</h3>
      <table>
        <thead><tr><th>Tier Option</th><th class="num">CUs</th><th class="num">Est. Utilization</th><th class="num">Monthly PAYG</th><th class="num">Monthly 1-Yr RI</th><th>Engineering Trade-Off</th></tr></thead>
        <tbody>
          <tr><td>Lower-Cost (${evalResult.alternatives.lowerCostSku})</td><td class="num">${evalResult.alternatives.lowerCostCu}</td><td class="num">${Math.min(100, Math.round((model.rawDemandCu / Math.max(1, evalResult.alternatives.lowerCostCu)) * 100))}%</td><td class="num">${currDef.format(lowerEcon.monthlyPaygUSD)}</td><td class="num">${currDef.format(lowerEcon.monthlyReservedCommitmentUSD)}</td><td>Minimal burst headroom; higher throttling risk</td></tr>
          <tr><td>Cost-Optimized (${model.costOptimizedSkuName})</td><td class="num">${model.costOptimizedSkuCu}</td><td class="num">${Math.min(100, Math.round((model.rawDemandCu / Math.max(1, model.costOptimizedSkuCu)) * 100))}%</td><td class="num">${currDef.format(optEcon.monthlyPaygUSD)}</td><td class="num">${currDef.format(optEcon.monthlyReservedCommitmentUSD)}</td><td>Fits raw baseline without 50% safety buffer</td></tr>
          <tr style="background:#eff6ff;"><td><strong>Recommended (${model.recommendedSkuName})</strong></td><td class="num">${model.recommendedSkuCu}</td><td class="num">${model.utilizationPercent}%</td><td class="num">${currDef.format(economics.monthlyPaygUSD)}</td><td class="num">${currDef.format(economics.monthlyReservedCommitmentUSD)}</td><td><strong>Balanced 50% planning headroom</strong></td></tr>
          ${nextEcon ? `<tr><td>Next Growth Tier (${model.nextSkuName})</td><td class="num">${model.nextSkuCu}</td><td class="num">${Math.min(100, Math.round((model.rawDemandCu / (model.nextSkuCu || 1)) * 100))}%</td><td class="num">${currDef.format(nextEcon.monthlyPaygUSD)}</td><td class="num">${currDef.format(nextEcon.monthlyReservedCommitmentUSD)}</td><td>Target upgrade tier upon sustained growth</td></tr>` : ""}
        </tbody>
      </table>
    </div>

    <div class="page-break"></div>

    <!-- PAGE 3+: FINANCIAL, GROWTH & METHODOLOGY -->
    <div class="page">
      <h2>3. Financial Transparency & Growth Forecast</h2>
      <table>
        <thead><tr><th>Commercial Parameter</th><th>PAYG (730h/mo)</th><th>1-Year Reserved</th><th>Governance & Exclusion Notes</th></tr></thead>
        <tbody>
          <tr><td>Hourly Rate (${model.regionName})</td><td class="num">${currDef.format(economics.hourlyPaygUSD)}/hr</td><td class="num">${currDef.format(economics.hourlyReservedUSD)}/hr</td><td>Source: Azure Retail Prices Snapshot (${regionInfo.verifiedDate})</td></tr>
          <tr><td>Monthly Compute Estimate</td><td class="num">${currDef.format(economics.monthlyPaygUSD)}</td><td class="num">${currDef.format(economics.monthlyReservedCommitmentUSD)}</td><td>Break-even threshold: ${economics.breakEvenOperatingHoursPerMonth} active hrs/mo</td></tr>
          <tr><td>Annual Compute Estimate</td><td class="num">${annualPaygStr}</td><td class="num">${annualResStr}</td><td>Est. Annual Savings: <strong>${annualSavStr}</strong> (${model.effectiveSavingsPercent.toFixed(2)}% at 730h/mo)</td></tr>
        </tbody>
      </table>

      <div class="chart-card" style="margin-bottom:8pt;">
        <h3>PAYG vs. 1-Year Reserved Annual Compute Comparison</h3>
        ${renderPaygVsReservedSvg(annualPaygStr, annualResStr, economics.annualPaygUSD, economics.annualReservedCommitmentUSD)}
      </div>

      <p style="font-size:8.2pt;">
        <strong>Financial Exclusions &amp; Non-Binding Notice:</strong> Displayed figures represent preliminary engineering estimates (not a binding Microsoft commercial quote). Excludes taxes, OneLake storage (~$0.023/GB/mo), BCDR geo-replication, network egress, and Power BI Pro/PPU licenses (F64+ includes free viewers). Official source: <a href="https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/" style="color:#0284c7;">https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/</a>
      </p>

      <h3>Illustrative Capacity Growth Forecast</h3>
      <p style="font-size:8.2pt;">Illustrative planning projection (+20% @ 6m, +50% @ 12m, +100% @ 24m) — not a measured historical workload trend.</p>
      <div class="chart-card" style="margin-bottom:8pt;">
        ${renderGrowthForecastSvg(model)}
      </div>
      <table>
        <thead><tr><th>Horizon</th><th class="num">Forecast Demand</th><th class="num">Threshold (${model.recommendedSkuName})</th><th>Upgrade Milestone &amp; Next Tier</th></tr></thead>
        <tbody>
          <tr><td>Current Baseline (${escapeHtml(model.assessmentDate)})</td><td class="num">${model.rawDemandCu.toFixed(2)} CU</td><td class="num">${model.recommendedSkuCu} CU</td><td>Raw: ${model.rawUtilizationPercent.toFixed(2)}% · Adjusted: ${model.adjustedUtilizationPercent.toFixed(2)}%</td></tr>
          <tr><td>6 Months (+20% illustrative)</td><td class="num">${model.growthM6Cu.toFixed(2)} CU</td><td class="num">${model.recommendedSkuCu} CU</td><td>Raw exhaustion: <strong>${escapeHtml(model.rawExceedsThresholdLabel)}</strong></td></tr>
          <tr><td>12 Months (+50% illustrative)</td><td class="num">${model.growthM12Cu.toFixed(2)} CU</td><td class="num">${model.recommendedSkuCu} CU</td><td>Planning horizon (w/ buffer): <strong>${escapeHtml(model.planningExceedsThresholdLabel)}</strong></td></tr>
          <tr><td>24 Months (+100% illustrative)</td><td class="num">${model.growthM24Cu.toFixed(2)} CU</td><td class="num">${model.recommendedSkuCu} CU</td><td>Next SKU: <strong>${model.nextSkuName}</strong> (+${currDef.format(model.additionalMonthlyCostUSD)}/mo)</td></tr>
        </tbody>
      </table>

      <h2>4. Methodology, Explainable Scores &amp; Provenance</h2>
      <table>
        <thead><tr><th>Metric</th><th class="num">Score</th><th>Formula &amp; Thresholds</th><th>Limitations</th></tr></thead>
        <tbody>
          <tr><td>Model Heuristic Score</td><td class="num">${model.modelHeuristicScore}%</td><td><code>100 - (optimizedTierRisk% * 0.5)</code></td><td>Reflects static headroom margin; does not guarantee zero throttling.</td></tr>
          <tr><td>Estimated Headroom Score</td><td class="num">${model.estimatedHeadroomScore}/100</td><td><code>100 - optimizedTierRisk%</code></td><td>Estimated planning indicator; validate via Fabric Capacity Metrics App.</td></tr>
          <tr><td>FinOps Utilization Alignment</td><td class="num">${model.finopsAlignmentScore}%</td><td><code>util &gt; 80 ? 100 - (util - 80) : util + (80 - util) * 0.5</code></td><td>Targets 80% steady-state utilization; assumes continuous 730h baseline.</td></tr>
        </tbody>
      </table>

      <table>
        <thead><tr><th>Workload / Reference</th><th>Deterministic Formula / Official Source</th></tr></thead>
        <tbody>
          <tr><td>Data Factory (24h) / Spark (24h) / Power BI (5m)</td><td><code>(pipelines/730)*activities*0.005 + GB*0.002</code> · <code>nodes*vCores*(hrs/24)*0.5</code> · <code>users*(scale*0.2)</code></td></tr>
          <tr><td>Report ID &amp; Timestamp</td><td><code>${model.reportId}</code> · ${model.generatedAt}</td></tr>
          <tr><td>Versions &amp; Pricing Snapshot</td><td>App v${model.appVersion} (${BUILD_INFO.commitHash}) · Engine v${model.engineVersion} · Dataset ${model.pricingDatasetVersion}</td></tr>
        </tbody>
      </table>

      <div class="disclaimer-box">
        <strong>Independent Project Disclaimer:</strong> ${REPORT_DISCLAIMER_TEXT}
      </div>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Generates structured tabular CSV content for financial modeling and spreadsheets.
 */
export function generateScenarioReportCSV(scenario: Scenario): string {
  const regionId = scenario.region || scenario.inputs.regionId || "eastus";
  const currencyCode = scenario.currency || scenario.inputs.currencyCode || "USD";
  const evalResult = scenario.evaluation || calculateCapacity(scenario.inputs);
  const safeSku = evalResult.targetSkuRecommendation.safeSkuName;
  const safeSkuCu = evalResult.targetSkuRecommendation.safeSkuCu;
  const baselineCu = evalResult.calculatedCuBaseline;

  const economics = calculateReservationEconomics(safeSkuCu, regionId, currencyCode, 730);

  const rows = [
    ["Metric", "Value", "Notes"],
    ["Scenario Name", scenario.name, "Scenario identifier"],
    ["Azure Region", regionId, "Deployment target"],
    ["Currency", currencyCode, "Billing currency"],
    ["Calculated Baseline CU", String(baselineCu), "Raw composite demand"],
    ["Recommended Safe SKU", safeSku, "Includes configured headroom buffer"],
    ["Safe SKU Capacity Units", String(safeSkuCu), "Allocated CU quota"],
    ["Monthly Operating Hours", String(730), "Standard monthly basis"],
    ["Hourly PAYG (USD)", String(economics.hourlyPaygUSD), "Base regional rate"],
    ["Monthly PAYG (USD)", String(economics.monthlyPaygUSD), "Continuous 730h PAYG cost"],
    ["Monthly 1-Yr Reserved (USD)", String(economics.monthlyReservedCommitmentUSD), "40.56% discount commitment"],
    ["Break-Even Hours / Month", String(economics.breakEvenOperatingHoursPerMonth), "Threshold for RI commitment"],
    ["Annual Savings via RI (USD)", String(economics.effectiveSavingsUSD * 12), "Savings at continuous 730h"],
    ["Methodology Version", REPORT_METHODOLOGY_VERSION, "Fabric Master v5.0.2"],
    ["Report Timestamp", new Date().toISOString(), "ISO 8601"]
  ];

  const sanitizeCsvCell = (cell: string) => {
    const safe = /^[=+\-@\t\r]/.test(cell) ? `'${cell}` : cell;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  return rows.map(r => r.map(sanitizeCsvCell).join(",")).join("\n");
}

/**
 * Triggers client-side download of self-contained HTML report.
 */
export function downloadHTMLReport(scenario: Scenario, options?: ReportOptions): void {
  const html = generatePrintableHTMLReport(scenario, options);
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fabric-master-report-${scenario.name.replace(/\s+/g, "-").toLowerCase()}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Triggers client-side download of CSV decision record.
 */
export function downloadCSVReport(scenario: Scenario): void {
  const csv = generateScenarioReportCSV(scenario);
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fabric-master-report-${scenario.name.replace(/\s+/g, "-").toLowerCase()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Opens report in a new printable browser tab and invokes window.print().
 */
export function openPrintableReportWindow(scenario: Scenario, options?: ReportOptions): void {
  const html = generatePrintableHTMLReport(scenario, options);
  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  }
}

/**
 * Generates a board-ready Markdown Architecture & FinOps Decision Brief.
 */
export function generateMarkdownDecisionBrief(scenario: Scenario, options?: ReportOptions): string {
  const evalResult = calculateCapacity(scenario.inputs);
  const skuName = evalResult.targetSkuRecommendation.safeSkuName;
  const skuCu = evalResult.targetSkuRecommendation.safeSkuCu;
  const regionId = scenario.region || "eastus";
  const currencyCode = scenario.currency || "USD";
  const curr = SUPPORTED_CURRENCIES[currencyCode] || SUPPORTED_CURRENCIES.USD;
  const econ = calculateReservationEconomics(skuCu, regionId, currencyCode, 730);

  return `# Microsoft Fabric Architecture & FinOps Decision Brief

**Scenario:** ${scenario.name}  
**Organization:** ${options?.organization || "Enterprise Workspace"}  
**Project:** ${options?.projectName || "Microsoft Fabric Capacity Planning"}  
**Prepared:** ${new Date().toISOString().split("T")[0]}  

---

## 1. Executive Recommendation
- **Recommended Safe Tier:** **${skuName}** (${skuCu} Capacity Units)
- **Baseline Composite Demand:** ${evalResult.calculatedCuBaseline.toFixed(2)} CUs (+50% concurrency headroom target: ${(evalResult.calculatedCuBaseline * 1.5).toFixed(2)} CUs)
- **Region & Currency:** \`${regionId}\` (${currencyCode})
- **PAYG Monthly Estimate (${econ.operatingHours} hrs/mo):** ${curr.format(econ.monthlyPaygUSD)}
- **1-Year Reserved Monthly Commitment:** ${curr.format(econ.monthlyReservedCommitmentUSD)} (Break-even: ~${econ.breakEvenOperatingHoursPerMonth} hrs/mo)

## 2. Workload Inputs
- **Data Factory:** ${scenario.inputs.dataFactoryInput.monthlyPipelines} pipelines/mo · ${scenario.inputs.dataFactoryInput.avgActivities} avg activities · ${scenario.inputs.dataFactoryInput.dataVolumeGb} GB/mo
- **Spark Compute:** ${scenario.inputs.sparkComputeInput.totalNodes} nodes × ${scenario.inputs.sparkComputeInput.vCoresPerNode} vCores · ${scenario.inputs.sparkComputeInput.dailyRuntimeHours} hrs/day
- **Power BI:** ${scenario.inputs.powerBiInput.peakConcurrentUsers} peak concurrent users · complexity scale ${scenario.inputs.powerBiInput.queryComplexityScale}/5

## 3. Governance Risks & Validation Next Steps
- **Validate against Telemetry:** Export 7–14 days from the Microsoft Fabric Capacity Metrics App into \`https://fabric.dattasable.com/observability\` before locking a 1-year Azure reservation.
- **Licensing Boundary:** ${skuCu >= 64 ? "F64+ supports qualifying Free Power BI viewers; Pro/PPU creator licenses remain required." : "Below F64, report viewers require Power BI Pro or PPU licenses."}

---
*Generated by Fabric Master (https://fabric.dattasable.com). Independent planning estimates — verify against official Microsoft Learn documentation.*
`;
}

/**
 * Generates an Azure Bicep template for provisioning the recommended Microsoft Fabric capacity.
 */
export function generateBicepTemplate(scenario: Scenario): string {
  const evalResult = calculateCapacity(scenario.inputs);
  const skuName = evalResult.targetSkuRecommendation.safeSkuName;
  const regionId = scenario.region || "eastus";
  const safeName = scenario.name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 18) || "fabriccap";

  return `// Microsoft Fabric Capacity Deployment (Bicep)
// Generated by Fabric Master — Verify admin email & resource group before deploying.

@description('Azure region for the Microsoft Fabric capacity')
param location string = '${regionId}'

@description('Fabric Capacity resource name (lowercase alphanumeric, 3-63 chars)')
param capacityName string = 'fc${safeName}'

@description('Fabric SKU tier recommended by Fabric Master')
param skuName string = '${skuName}'

@description('Capacity Administrator Entra ID UPNs')
param adminMembers array = [
  'fabric-admin@contoso.com'
]

resource fabricCapacity 'Microsoft.Fabric/capacities@2023-11-01' = {
  name: capacityName
  location: location
  sku: {
    name: skuName
    tier: 'Fabric'
  }
  properties: {
    administration: {
      members: adminMembers
    }
  }
  tags: {
    managedBy: 'fabric-master'
    scenario: '${scenario.name.replace(/'/g, "")}'
  }
}

output capacityId string = fabricCapacity.id
`;
}

/**
 * Generates a Terraform (azurerm) HCL snippet for provisioning the recommended Fabric capacity.
 */
export function generateTerraformTemplate(scenario: Scenario): string {
  const evalResult = calculateCapacity(scenario.inputs);
  const skuName = evalResult.targetSkuRecommendation.safeSkuName;
  const regionId = scenario.region || "eastus";
  const safeName = scenario.name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 18) || "fabriccap";

  return `# Microsoft Fabric Capacity (Terraform AzAPI / AzureRM)
# Generated by Fabric Master — Verify admin UPNs & auto-pause schedule before applying.

variable "location" {
  type    = string
  default = "${regionId}"
}

variable "fabric_sku" {
  type    = string
  default = "${skuName}"
}

resource "azurerm_resource_group" "fabric" {
  name     = "rg-fabric-${safeName}"
  location = var.location
}

resource "azapi_resource" "fabric_capacity" {
  type      = "Microsoft.Fabric/capacities@2023-11-01"
  name      = "fc${safeName}"
  parent_id = azurerm_resource_group.fabric.id
  location  = azurerm_resource_group.fabric.location

  body = jsonencode({
    sku = {
      name = var.fabric_sku
      tier = "Fabric"
    }
    properties = {
      administration = {
        members = ["fabric-admin@contoso.com"]
      }
    }
  })

  tags = {
    managedBy = "fabric-master"
  }
}
`;
}

export function downloadTextArtifact(content: string, filename: string, mimeType = "text/plain"): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
