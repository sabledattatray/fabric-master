import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Compass, CheckCircle2, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import {
  PLATFORM_GUIDANCE,
  evaluateMigrationReadiness,
  type SourcePlatform,
} from "../lib/migration";

export function MigrationPlanner() {
  const [platform, setPlatform] = useState<SourcePlatform>("powerbi-premium");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const info = PLATFORM_GUIDANCE[platform];
  const readiness = evaluateMigrationReadiness(platform, checked);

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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Pre-Cutover Engineering Checklist
              </h3>
              <span className="text-xs font-mono text-[var(--color-text-secondary)]">
                {readiness.completedCount}/{readiness.totalCount} complete ({readiness.percentComplete}% · {readiness.status})
              </span>
            </div>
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
