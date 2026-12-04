import React from "react";
import { Map, ExternalLink } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";

const ROADMAP_GROUPS = [
  {
    status: "Shipped in v5.0",
    items: [
      "Centralized Official Source Registry & Calculation Methodology page",
      "Total Cost of Ownership (TCO) 3-Year Forecast & Migration Planner",
      "Searchable Microsoft Fabric Engineering Glossary",
      "Locale-aware 2-decimal currency formatting & HTML report XSS sanitization",
    ],
  },
  {
    status: "Planned / Under Evaluation",
    items: [
      "Optional Azure Retail Prices API sync for live regional rate verification",
      "Expanded Real-Time Intelligence (Eventhouse/KQL) and Data Warehouse CU workload inputs",
      "Automated Playwright E2E and Lighthouse Core Web Vitals CI pipeline",
      "Additional community-contributed reference architecture templates",
    ],
  },
];

export function RoadmapPage() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Public Engineering Roadmap | Fabric Master"
        description="Explore shipped Microsoft Fabric FinOps capabilities, telemetry tools, and planned engineering improvements for Fabric Master on GitHub."
        url="https://fabric.dattasable.com/roadmap"
      />
      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <Map size={15} aria-hidden="true" />
            OPEN-SOURCE ROADMAP
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Fabric Master Roadmap</h1>
          <p className="text-[var(--color-text-secondary)]">
            Planned features are explicitly separated from shipped tools. Contributions and feature proposals are welcome on GitHub.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {ROADMAP_GROUPS.map((group) => (
            <section
              key={group.status}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3"
            >
              <h2 className="text-lg font-semibold">{group.status}</h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--color-text-secondary)]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <a
          href="https://github.com/sabledattatray/fabric-master/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-[var(--color-action)] text-[var(--color-action-text)]"
        >
          Propose a Feature on GitHub <ExternalLink size={14} />
        </a>
      </main>
      <Footer />
    </div>
  );
}
