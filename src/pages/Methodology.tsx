import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, ShieldCheck, BookOpen, Calculator } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import { OFFICIAL_SOURCE_REGISTRY } from "../data/sourceRegistry";

export function Methodology() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Microsoft Fabric Capacity & FinOps Calculation Methodology",
    description:
      "Transparent engineering formulas, smoothing assumptions, limitations, and official Microsoft source registry behind Fabric Master.",
    url: "https://fabric.dattasable.com/methodology",
    author: { "@type": "Person", name: "Datta Sable", url: "https://dattasable.com" },
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Pricing Sources & Methodology | Fabric Master"
        description="Inspect Fabric Master's deterministic capacity sizing formulas, FinOps assumptions, known limitations, and verified Microsoft Learn and Azure pricing sources."
        keywords="Fabric Master methodology, Microsoft Fabric capacity formulas, Fabric pricing sources"
        url="https://fabric.dattasable.com/methodology"
        schema={schema}
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <ShieldCheck size={15} aria-hidden="true" />
            TRANSPARENT ENGINEERING METHODOLOGY
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Calculation Methodology &amp; Official Sources
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Fabric Master is an independent planning workbench. Every capacity recommendation, smoothing model, and financial estimate uses deterministic formulas and documented assumptions rather than black-box guesses.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
            <h2 className="text-xl font-semibold">1. Capacity Demand Model</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Baseline Capacity Unit (CU) demand sums Data Factory orchestration &amp; data movement, Spark compute vCore utilization, and Power BI interactive concurrency:
            </p>
            <ul className="text-sm space-y-2 font-mono bg-[var(--color-surface-elevated)] p-4 rounded-lg border border-[var(--color-border)]">
              <li>DF CU = (monthlyPipelines / 730) * avgActivities * 0.005 + (dataVolumeGb * 0.002)</li>
              <li>Spark CU = totalNodes * vCoresPerNode * (dailyRuntimeHours / 24) * 0.5</li>
              <li>Power BI CU = peakConcurrentUsers * (queryComplexityScale * 0.2)</li>
              <li>Recommended Safe SKU = smallest F-SKU &gt;= (Baseline CU * 1.5)</li>
            </ul>
            <p className="text-xs text-[var(--color-text-muted)]">
              Note: Average utilization alone never proves capacity suitability. Always validate peak bursts and 30-second evaluation intervals in the Fabric Capacity Metrics app.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
            <h2 className="text-xl font-semibold">2. FinOps &amp; Reservation Economics</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Pay-As-You-Go (PAYG) and 1-Year Reserved Capacity costs are calculated from regional CU-hour rates without premature intermediate rounding:
            </p>
            <ul className="text-sm space-y-2 font-mono bg-[var(--color-surface-elevated)] p-4 rounded-lg border border-[var(--color-border)]">
              <li>PAYG Monthly = SKU_CUs * regionalCuRate * operatingHours</li>
              <li>Reserved Monthly = SKU_CUs * regionalCuRate * 0.59 * 730</li>
              <li>Break-Even Utilization = Reserved Monthly / Full-Month PAYG</li>
            </ul>
            <p className="text-xs text-[var(--color-text-muted)]">
              Pausing a capacity stops PAYG compute billing, whereas an Azure Reservation commitment continues for its 1-year term. Storage, egress, and Power BI Pro/PPU licenses are modeled separately.
            </p>
          </div>
        </section>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">3. Centralized Official Source Registry</h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                All technical specifications and baseline pricing references tracked in <code className="font-mono text-xs">src/data/sourceRegistry.ts</code>.
              </p>
            </div>
            <Link
              to="/wizard"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-[var(--color-action)] text-[var(--color-action-text)]"
            >
              <Calculator size={15} />
              Open Capacity Calculator
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-text-muted)]">
                  <th className="py-3 pr-4 font-medium">Source</th>
                  <th className="py-3 pr-4 font-medium">Applicable Features</th>
                  <th className="py-3 pr-4 font-medium">Last Verified</th>
                  <th className="py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {OFFICIAL_SOURCE_REGISTRY.map((entry) => (
                  <tr key={entry.sourceId}>
                    <td className="py-3 pr-4">
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--color-accent-primary)] hover:underline inline-flex items-center gap-1"
                      >
                        {entry.title}
                        <ExternalLink size={12} />
                      </a>
                      <div className="text-xs text-[var(--color-text-muted)]">{entry.publisher}</div>
                    </td>
                    <td className="py-3 pr-4 text-[var(--color-text-secondary)]">{entry.applicableFeature}</td>
                    <td className="py-3 pr-4 tabular-nums text-[var(--color-text-secondary)]">{entry.lastVerifiedDate}</td>
                    <td className="py-3">
                      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-[var(--color-accent-soft)] text-[var(--color-accent-primary)]">
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-2">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <BookOpen size={18} />
            What Estimates Cannot Predict
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Heuristic planning models cannot replace a representative pilot. Skewed Spark joins, inefficient DAX measures, DirectQuery fallback in Direct Lake, unoptimized small Parquet files, or external source-system latency can all cause throttling even on an otherwise appropriately sized F-SKU.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
