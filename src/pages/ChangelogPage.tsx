import React from "react";
import { Link } from "react-router-dom";
import { History, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";

const RELEASES = [
  {
    version: "v5.0.0",
    date: "2026-12-04",
    highlights: [
      "Centralized Official Source Registry (src/data/sourceRegistry.ts) and transparent Methodology page (/methodology).",
      "Added FinOps Total Cost of Ownership & 3-Year Forecast (/tco), Migration Planner (/migration-planner), and Engineering Glossary (/glossary).",
      "Upgraded locale-aware 2-decimal currency formatting (including INR ₹1,00,000.00), HTML report XSS escaping, and 512 KB JSON import guard.",
      "Reduced main entry JS bundle below 300 KB via vendor chunking and added 10 topic-specific WebP blog featured images with Google Image Sitemap.",
    ],
  },
  {
    version: "v4.0.0",
    date: "2026-11-28",
    highlights: [
      "Launched Unified Engineering Workspace with local-first scenario CRUD, JSON import/export, and printable 5-page HTML/PDF decision reports.",
      "Added Capacity Observability & 24-hour smoothing simulator with Capacity Metrics CSV/JSON parsing.",
      "Launched Architecture Studio, OneLake Visualizer, and rule-based Engineering Advisor.",
      "Published 10 technical Microsoft Fabric engineering blog guides with mobile collapsible TOC.",
    ],
  },
];

export function ChangelogPage() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Release Changelog & Updates | Fabric Master"
        description="Release history and engineering improvements for Fabric Master, the open-source Microsoft Fabric capacity planning and FinOps workbench."
        url="https://fabric.dattasable.com/changelog"
      />
      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <History size={15} aria-hidden="true" />
            RELEASE HISTORY
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Fabric Master Changelog</h1>
          <p className="text-[var(--color-text-secondary)]">
            Track verified releases, calculation engine updates, and documentation expansions.
          </p>
        </header>

        <div className="space-y-6">
          {RELEASES.map((rel) => (
            <section
              key={rel.version}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">{rel.version}</h2>
                <time className="text-xs font-mono text-[var(--color-text-muted)]">{rel.date}</time>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
                {rel.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <Link
          to="/roadmap"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-primary)] hover:underline"
        >
          View Public Roadmap <ArrowRight size={14} />
        </Link>
      </main>
      <Footer />
    </div>
  );
}
