import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Compass, CheckCircle2, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";

type SourcePlatform = "powerbi-premium" | "synapse" | "sql-ssis" | "databricks";

const PLATFORM_GUIDANCE: Record<
  SourcePlatform,
  {
    label: string;
    targetPattern: string;
    skuMappingNote: string;
    checklist: string[];
  }
> = {
  "powerbi-premium": {
    label: "Power BI Premium (P1–P5)",
    targetPattern: "Direct F-SKU capacity transition (P1 ≈ F64 baseline CUs)",
    skuMappingNote:
      "F64+ preserves Power BI Free viewer access. Validate peak semantic model refresh overlap and Direct Lake readiness before cutover.",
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
    checklist: [
      "Audit Python/Conda dependencies and create versioned Fabric Spark Environments.",
      "Test Native Execution Engine and V-Order optimization on large fact tables.",
      "Verify Unity Catalog / OneLake security permission parity.",
      "Benchmark Direct Lake semantic models against existing Import or DirectQuery reports.",
    ],
  },
};

export function MigrationPlanner() {
  const [platform, setPlatform] = useState<SourcePlatform>("powerbi-premium");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const info = PLATFORM_GUIDANCE[platform];

  const toggle = (item: string) =>
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Migration Planner | Fabric Master"
        description="Plan migrations from Power BI Premium P-SKUs, Azure Synapse, SQL Server/SSIS, or Databricks to Microsoft Fabric with practical architecture checklists."
        keywords="Microsoft Fabric migration planner, Power BI Premium to Fabric F64, Synapse to Fabric migration"
        url="https://fabric.dattasable.com/migration-planner"
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <Compass size={15} aria-hidden="true" />
            ARCHITECTURE &amp; MIGRATION
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Microsoft Fabric Migration Planner
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-2xl">
            Select your current data platform to review target Fabric patterns, licensing transitions, and pre-cutover validation steps.
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(PLATFORM_GUIDANCE) as SourcePlatform[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPlatform(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                platform === key
                  ? "bg-[var(--color-action)] text-[var(--color-action-text)] border-transparent"
                  : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]"
              }`}
            >
              {PLATFORM_GUIDANCE[key].label}
            </button>
          ))}
        </div>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
          <div>
            <h2 className="text-xl font-semibold">{info.targetPattern}</h2>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">{info.skuMappingNote}</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Pre-Cutover Engineering Checklist
            </h3>
            <ul className="space-y-2">
              {info.checklist.map((item) => {
                const isDone = !!checked[item];
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggle(item)}
                      className="w-full text-left flex items-start gap-3 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] hover:border-[var(--color-accent-primary)] transition-colors"
                    >
                      <CheckCircle2
                        size={18}
                        className={`mt-0.5 shrink-0 ${
                          isDone ? "text-[var(--color-success)]" : "text-[var(--color-text-muted)]"
                        }`}
                      />
                      <span className={`text-sm ${isDone ? "line-through text-[var(--color-text-muted)]" : ""}`}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/wizard"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-[var(--color-action)] text-[var(--color-action-text)]"
            >
              Estimate Target F-SKU <ArrowRight size={14} />
            </Link>
            <Link
              to="/docs/migrating-to-fabric"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium border border-[var(--color-border)]"
            >
              Read Full Migration Guide
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
