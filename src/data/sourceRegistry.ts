/**
 * Centralized Official Source Registry (Fabric Master v5.0 - PRD Section 39)
 * Tracks all authoritative Microsoft Learn, Azure Retail Pricing, and web standards references
 * used across capacity calculations, FinOps pricing, and engineering documentation.
 */

export type SourceStatus = "verified" | "preview" | "outdated";

export interface OfficialSourceEntry {
  sourceId: string;
  title: string;
  publisher: string;
  url: string;
  applicableFeature: string;
  lastVerifiedDate: string;
  effectiveDate?: string;
  retrievalDate?: string;
  region?: string;
  meter?: string;
  currency?: string;
  unit?: string;
  snapshotHash?: string;
  assumptions: string[];
  status: SourceStatus;
}

export const OFFICIAL_SOURCE_REGISTRY: OfficialSourceEntry[] = [
  {
    sourceId: "ms-fabric-pricing",
    title: "Microsoft Fabric Pricing & Regional Estimates",
    publisher: "Microsoft Azure",
    url: "https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/",
    applicableFeature: "Cost Calculator, Regional Pricing, Reserved Savings",
    lastVerifiedDate: "2026-10-26",
    effectiveDate: "2024-06-01",
    retrievalDate: "2026-10-26",
    region: "eastus",
    meter: "Fabric Capacity - Compute Units (CU)",
    currency: "USD",
    unit: "1 CU-Hour",
    snapshotHash: "snap-2026-10-eastus-v1",
    assumptions: [
      "US East baseline PAYG rate is $0.1800 per CU-hour.",
      "1-Year Reserved Capacity provides ~41% discount vs continuous 730-hour PAYG.",
      "Regional multipliers and currency exchange rates are planning snapshots, not live Azure quotes.",
    ],
    status: "verified",
  },
  {
    sourceId: "ms-fabric-plan-capacity",
    title: "Plan your Microsoft Fabric capacity size",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/fabric/enterprise/plan-capacity",
    applicableFeature: "Capacity Calculator, SKU Explorer, Engineering Workspace",
    lastVerifiedDate: "2026-11-28",
    assumptions: [
      "F-SKUs scale in powers of two from F2 (2 CUs) to F2048 (2048 CUs).",
      "Workload sizing must be validated against representative peaks in the Capacity Metrics app.",
    ],
    status: "verified",
  },
  {
    sourceId: "ms-fabric-licenses",
    title: "Microsoft Fabric licenses and Power BI Free viewer rules",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/fabric/enterprise/licenses",
    applicableFeature: "Power BI Capacity Calculator, F-SKU Comparisons",
    lastVerifiedDate: "2026-11-28",
    assumptions: [
      "F64 and larger capacities allow Power BI Free users to consume shared reports.",
      "Content creators and publishers still require Power BI Pro or PPU licenses.",
      "Copilot eligibility and free-viewer licensing are independent controls.",
    ],
    status: "verified",
  },
  {
    sourceId: "ms-fabric-throttling",
    title: "Understand Fabric capacity throttling and smoothing",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/fabric/enterprise/throttling",
    applicableFeature: "Capacity Observability, Throttling Simulator",
    lastVerifiedDate: "2026-11-28",
    assumptions: [
      "Capacity is evaluated in 30-second timepoints.",
      "Background workloads (Spark, Pipelines) smooth across 24 hours; interactive workloads smooth over shorter windows (minimum 5 minutes).",
      "Progressive throttling stages: 10m overage protection -> 20s interactive delay -> 60m interactive rejection -> 24h background rejection.",
    ],
    status: "verified",
  },
  {
    sourceId: "ms-fabric-metrics-app",
    title: "Microsoft Fabric Capacity Metrics app",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app",
    applicableFeature: "Observability CSV/JSON Import, Capacity Assessment",
    lastVerifiedDate: "2026-11-28",
    assumptions: [
      "Telemetry exports reflect 30-second CU evaluation intervals.",
    ],
    status: "verified",
  },
  {
    sourceId: "ms-fabric-copilot-consumption",
    title: "Copilot in Fabric capacity consumption",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-consumption",
    applicableFeature: "Capacity Calculator, AI Advisor, F-SKU Detail Pages",
    lastVerifiedDate: "2026-11-28",
    assumptions: [
      "Copilot requests consume Fabric CUs as background/interactive operations depending on experience.",
      "Paid F-SKUs (F2+) can enable Copilot subject to tenant admin settings.",
    ],
    status: "verified",
  },
  {
    sourceId: "ms-fabric-pipelines-pricing",
    title: "Pipelines pricing for Data Factory in Microsoft Fabric",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/fabric/data-factory/pricing-pipelines",
    applicableFeature: "Data Factory Cost & CU Estimation",
    lastVerifiedDate: "2026-11-28",
    assumptions: [
      "Orchestration activity runs and Copy activity Data Movement Units (DMUs) are metered separately.",
    ],
    status: "verified",
  },
  {
    sourceId: "ms-azure-retail-prices",
    title: "Azure Retail Prices REST API",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/rest/api/cost-management/retail-prices/azure-retail-prices",
    applicableFeature: "Pricing Provenance & Snapshot Validation",
    lastVerifiedDate: "2026-10-26",
    retrievalDate: "2026-10-26",
    region: "global",
    meter: "Azure Retail Prices v2023-01-01-preview",
    currency: "USD",
    unit: "1 Hour",
    snapshotHash: "snap-retail-api-2026-10",
    assumptions: [
      "Used as reference schema for meter names, currencies, and reservation terms.",
    ],
    status: "verified",
  },
];
