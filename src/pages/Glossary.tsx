import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Search, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";

interface GlossaryTerm {
  term: string;
  category: "Capacity" | "FinOps" | "OneLake & Storage" | "Observability" | "Power BI";
  definition: string;
  relatedHref?: string;
  relatedLabel?: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Capacity Unit (CU)",
    category: "Capacity",
    definition:
      "The shared compute unit of Microsoft Fabric. Each F-SKU provisions a fixed number of CUs per second (for example, F64 provides 64 CUs/sec or 230,400 CU-seconds per hour).",
    relatedHref: "/wizard",
    relatedLabel: "Capacity Calculator",
  },
  {
    term: "F-SKU",
    category: "Capacity",
    definition:
      "Microsoft Fabric capacity tiers scaling in powers of two from F2 (2 CUs) up to F2048 (2,048 CUs). Paid through Azure Pay-As-You-Go or 1-Year Reserved Capacity.",
    relatedHref: "/fsku-comparisons",
    relatedLabel: "Compare F-SKUs",
  },
  {
    term: "Smoothing",
    category: "Observability",
    definition:
      "Fabric's mechanism for spreading bursty CU consumption over future 30-second evaluation intervals. Background jobs (Spark, Data Factory) smooth over 24 hours; interactive operations (Power BI) smooth over shorter windows (minimum 5 minutes).",
    relatedHref: "/observability",
    relatedLabel: "Capacity Observability",
  },
  {
    term: "Carryforward & Burndown",
    category: "Observability",
    definition:
      "When smoothed demand exceeds 100% of provisioned CUs, excess CU-seconds accumulate as carryforward debt. Subsequent idle capacity pays down ('burns down') that debt before throttling resets.",
    relatedHref: "/blog/fabric-throttling-smoothing-carryforward-metrics",
    relatedLabel: "Throttling Deep Dive",
  },
  {
    term: "Bursting",
    category: "Capacity",
    definition:
      "Allows short-running workloads to temporarily consume more CUs than the SKU's nominal steady rate so jobs finish faster, while still charging those CU-seconds into the smoothing window.",
  },
  {
    term: "Throttling Stages",
    category: "Observability",
    definition:
      "Progressive protection triggered by future overage: 10 minutes overage triggers 20-second interactive delays; 60 minutes triggers interactive rejection; 24 hours triggers background rejection.",
    relatedHref: "/observability",
    relatedLabel: "Throttling Simulator",
  },
  {
    term: "OneLake",
    category: "OneLake & Storage",
    definition:
      "The unified, multi-cloud SaaS data lake for the entire Microsoft Fabric tenant, storing open Delta Parquet tables and files without requiring separate storage accounts per workspace.",
    relatedHref: "/architecture/onelake",
    relatedLabel: "OneLake Visualizer",
  },
  {
    term: "OneLake Shortcut",
    category: "OneLake & Storage",
    definition:
      "A zero-copy pointer inside a Lakehouse or KQL Database referencing data in another OneLake location, ADLS Gen2, Amazon S3, or Google Cloud Storage.",
  },
  {
    term: "Direct Lake",
    category: "Power BI",
    definition:
      "A Power BI semantic model storage mode that loads Delta Parquet columns on-demand from OneLake directly into the VertiPaq engine without traditional Import scheduling.",
    relatedHref: "/blog/direct-lake-fabric-query-modes-fallback-capacity",
    relatedLabel: "Direct Lake Guide",
  },
  {
    term: "DirectQuery Fallback",
    category: "Power BI",
    definition:
      "In Direct Lake on SQL mode, queries that exceed guardrails or use SQL-based security fall back to the SQL analytics endpoint via DirectQuery, increasing latency and CU cost.",
    relatedHref: "/power-bi-capacity",
    relatedLabel: "Power BI Capacity Tool",
  },
  {
    term: "V-Order",
    category: "OneLake & Storage",
    definition:
      "Write-time Parquet sorting, row-group distribution, and dictionary encoding optimization in Fabric that accelerates Power BI Direct Lake and SQL read performance.",
  },
  {
    term: "Pay-As-You-Go (PAYG)",
    category: "FinOps",
    definition:
      "Hourly Azure billing for Fabric capacity that can be paused and resumed. Ideal for dev/test or intermittent batch schedules.",
    relatedHref: "/cost-calculator",
    relatedLabel: "Cost Calculator",
  },
  {
    term: "1-Year Reserved Capacity",
    category: "FinOps",
    definition:
      "An Azure 1-year capacity commitment offering roughly 41% savings over continuous 730-hour/month PAYG. Pausing a capacity does not cancel a reservation commitment.",
    relatedHref: "/reserved-savings",
    relatedLabel: "Reserved Savings",
  },
  {
    term: "Medallion Architecture",
    category: "OneLake & Storage",
    definition:
      "A layered Lakehouse pattern separating Bronze (raw landed data), Silver (validated, deduplicated, conformed Delta tables), and Gold (curated business marts).",
    relatedHref: "/architecture/planner",
    relatedLabel: "Architecture Planner",
  },
];

export function Glossary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const categories = ["All", "Capacity", "FinOps", "OneLake & Storage", "Observability", "Power BI"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      const matchText =
        !q || item.term.toLowerCase().includes(q) || item.definition.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [query, category]);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Engineering Glossary | Fabric Master"
        description="Clear, accurate engineering definitions for Microsoft Fabric Capacity Units (CU), smoothing, carryforward, Direct Lake, OneLake shortcuts, and FinOps terms."
        keywords="Microsoft Fabric glossary, Capacity Unit definition, Fabric smoothing, Direct Lake fallback"
        url="https://fabric.dattasable.com/glossary"
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <BookOpen size={15} aria-hidden="true" />
            KNOWLEDGE LIBRARY
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Microsoft Fabric Engineering Glossary
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-2xl">
            Concise technical definitions for capacity planning, observability, OneLake storage, and FinOps terminology.
          </p>
        </header>

        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter glossary terms..."
              aria-label="Filter glossary terms"
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  category === cat
                    ? "bg-[var(--color-action)] text-[var(--color-action-text)] border-transparent"
                    : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.term}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold">{item.term}</h2>
                  <span className="text-xs px-2 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {item.definition}
                </p>
              </div>
              {item.relatedHref && (
                <Link
                  to={item.relatedHref}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                >
                  {item.relatedLabel}
                  <ArrowRight size={12} />
                </Link>
              )}
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
