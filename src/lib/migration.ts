export type SourcePlatform = "powerbi-premium" | "synapse" | "sql-ssis" | "databricks";

export interface PlatformGuidance {
  label: string;
  targetPattern: string;
  skuMappingNote: string;
  checklist: string[];
  recommendedStartingSku: string;
}

export const PLATFORM_GUIDANCE: Record<SourcePlatform, PlatformGuidance> = {
  "powerbi-premium": {
    label: "Power BI Premium (P1–P5)",
    targetPattern: "Direct F-SKU capacity transition (P1 ≈ F64 baseline CUs)",
    skuMappingNote:
      "F64+ preserves Power BI Free viewer access. Validate peak semantic model refresh overlap and Direct Lake readiness before cutover.",
    recommendedStartingSku: "F64",
    checklist: [
      "Audit workspace count, semantic model memory footprint, and refresh schedules.",
      "Verify Power BI Pro/PPU licenses for all content publishers.",
      "Pilot Direct Lake on OneLake vs Import mode on representative queries.",
      "Monitor 30-second CU intervals in the Fabric Capacity Metrics app for 14 days.",
    ],
  },
  synapse: {
    label: "Azure Synapse Analytics",
    targetPattern: "Fabric Data Warehouse + Lakehouse + Data Factory Pipelines",
    skuMappingNote:
      "Separate Dedicated SQL Pool DWU concurrency from Spark ETL jobs; Fabric unifies both on one shared CU pool with 24h background smoothing.",
    recommendedStartingSku: "F32",
    checklist: [
      "Inventory Dedicated SQL Pool stored procedures, T-SQL syntax differences, and Serverless views.",
      "Convert Synapse Pipelines to Fabric Data Factory pipelines or metadata-driven ELT.",
      "Migrate ADLS Gen2 Parquet/Delta data using OneLake Shortcuts for zero-copy staging.",
      "Validate multi-table ACID transaction boundaries in Fabric Warehouse.",
    ],
  },
  "sql-ssis": {
    label: "On-Premises SQL Server / SSIS",
    targetPattern: "On-Premises Data Gateway + Fabric Lakehouse / Warehouse",
    skuMappingNote:
      "Refactor legacy SSIS packages into Fabric Data Factory Copy/Fast Copy activities and Dataflow Gen2 or Spark notebooks.",
    recommendedStartingSku: "F16",
    checklist: [
      "Deploy high-availability On-Premises Data Gateway or Virtual Network Data Gateway.",
      "Replace row-by-row SSIS transformations with query-folded Dataflow Gen2 or Spark.",
      "Implement Bronze/Silver/Gold Medallion tables with automated data quality gates.",
      "Establish incremental watermark control tables before retiring legacy jobs.",
    ],
  },
  databricks: {
    label: "Azure Databricks + Power BI",
    targetPattern: "Fabric Spark + OneLake Delta Shortcuts + Direct Lake",
    skuMappingNote:
      "You can keep existing Delta tables in ADLS Gen2 and expose them via OneLake Shortcuts to eliminate dual storage copies during phased migration.",
    recommendedStartingSku: "F64",
    checklist: [
      "Audit Python/Conda dependencies and create versioned Fabric Spark Environments.",
      "Test Native Execution Engine and V-Order optimization on large fact tables.",
      "Verify Unity Catalog / OneLake security permission parity.",
      "Benchmark Direct Lake semantic models against existing Import or DirectQuery reports.",
    ],
  },
};

export interface MigrationReadinessSummary {
  platform: SourcePlatform;
  completedCount: number;
  totalCount: number;
  percentComplete: number;
  status: "Not Started" | "In Progress" | "Cutover Ready";
  recommendedStartingSku: string;
}

export function evaluateMigrationReadiness(
  platform: SourcePlatform,
  checked: Record<string, boolean>,
): MigrationReadinessSummary {
  const guidance = PLATFORM_GUIDANCE[platform] || PLATFORM_GUIDANCE["powerbi-premium"];
  const totalCount = guidance.checklist.length;
  const completedCount = guidance.checklist.filter((item) => Boolean(checked[item])).length;
  const percentComplete = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const status: MigrationReadinessSummary["status"] =
    completedCount === 0
      ? "Not Started"
      : completedCount === totalCount
        ? "Cutover Ready"
        : "In Progress";

  return {
    platform,
    completedCount,
    totalCount,
    percentComplete,
    status,
    recommendedStartingSku: guidance.recommendedStartingSku,
  };
}
