import React from "react";
import { Link } from "react-router-dom";
import { Award, ExternalLink, ArrowRight, BookOpen } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import { trackProductEvent } from "../lib/analytics";

interface CertTrack {
  code: string;
  title: string;
  credential: string;
  audience: string;
  studyGuideUrl: string;
  skills: string[];
  recommendedTools: Array<{ label: string; to: string }>;
  exercise: string;
}

const CERTIFICATION_TRACKS: CertTrack[] = [
  {
    code: "DP-600",
    title: "Implementing Analytics Solutions Using Microsoft Fabric",
    credential: "Microsoft Certified: Fabric Analytics Engineer Associate",
    audience: "Analytics engineers, BI developers, and data analysts managing semantic models and enterprise analytics.",
    studyGuideUrl: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
    skills: [
      "Plan, implement, and manage an analytics solution (workspaces, capacity & governance)",
      "Manage semantic models (Power BI Direct Lake vs. Import modes, DAX optimization)",
      "Prepare and enrich data in Lakehouses and Data Warehouses",
      "Explore, query, and serve governed analytical datasets",
    ],
    recommendedTools: [
      { label: "Power BI & Semantic Model Analyzer", to: "/power-bi-capacity" },
      { label: "Capacity Calculator", to: "/wizard" },
    ],
    exercise:
      "Exercise: Export a semantic model .tmdl or .bim file, check for calculated columns that trigger DirectQuery fallback in Direct Lake mode, and model concurrent viewer CU demand at F32 vs. F64.",
  },
  {
    code: "DP-700",
    title: "Implementing Data Engineering Solutions Using Microsoft Fabric",
    credential: "Microsoft Certified: Fabric Data Engineer Associate",
    audience: "Data engineers building ingestion pipelines, Spark notebooks, Lakehouses, and Real-Time Intelligence.",
    studyGuideUrl: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700",
    skills: [
      "Ingest and transform data using Data Factory Pipelines, Dataflow Gen2, and Spark",
      "Implement and manage Lakehouse Delta tables, shortcuts, and Mirroring",
      "Implement Real-Time Intelligence (Eventstreams, Eventhouse / KQL, Activator)",
      "Secure, monitor, and troubleshoot capacity smoothing & pipeline runs",
    ],
    recommendedTools: [
      { label: "Architecture Studio", to: "/architecture/planner" },
      { label: "Capacity Observability", to: "/observability" },
    ],
    exercise:
      "Exercise: Design a Medallion Lakehouse topology in Architecture Planner, attach OneLake shortcuts, and simulate 24h Spark batch smoothing vs. 5m interactive bursts in Observability.",
  },
  {
    code: "DP-800",
    title: "Developing AI-Enabled Database Solutions",
    credential: "Microsoft Certified: SQL AI Developer Associate",
    audience: "Developers building modern SQL Server, Azure SQL, and Fabric SQL database solutions with vector search and RAG.",
    studyGuideUrl: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-800",
    skills: [
      "Design and develop database solutions (advanced T-SQL, programmability, indexing)",
      "Implement security, compliance, performance tuning, and database CI/CD",
      "Build AI-enabled database capabilities (embeddings, vector search, RAG workflows)",
    ],
    recommendedTools: [
      { label: "Governance Readiness", to: "/governance" },
      { label: "Fabric IQ Companion", to: "/publications/fabric-iq-semantic-models-ai-agents-mcp" },
    ],
    exercise:
      "Exercise: Review SQL database security controls in the Governance Readiness Assessment and trace how Fabric Mirroring replicates operational SQL data into OneLake.",
  },
];

export function Certifications() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Fabric Certifications (DP-600, DP-700, DP-800)"
        description="Source-verified Microsoft Fabric certification roadmap covering DP-600, DP-700, and DP-800 skills measured, Microsoft Learn links, and labs."
        url="https://fabric.dattasable.com/certifications"
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <Award size={15} aria-hidden="true" />
            CERTIFICATION LEARNING CENTER · VERIFIED 2026-12-04
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Microsoft Fabric Certification Roadmap
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Official Microsoft Learn certification overview, skills measured, and hands-on Fabric Master exercises for DP-600, DP-700, and DP-800.
          </p>
        </header>

        <div className="space-y-6">
          {CERTIFICATION_TRACKS.map((track) => (
            <article
              key={track.code}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-primary)]">
                    Exam {track.code} · Passing Score 700+
                  </span>
                  <h2 className="text-xl font-bold mt-1">{track.title}</h2>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{track.credential}</p>
                </div>
                <a
                  href={track.studyGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProductEvent("certification_visit", { exam: track.code })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-1.5 text-xs font-semibold hover:text-[var(--color-accent-primary)]"
                >
                  Official Microsoft Learn Study Guide <ExternalLink size={12} />
                </a>
              </div>

              <p className="text-sm text-[var(--color-text-secondary)]">{track.audience}</p>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  Skills Measured
                </h3>
                <ul className="list-disc pl-5 text-sm text-[var(--color-text-secondary)] space-y-1">
                  {track.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3.5 text-xs text-[var(--color-text-secondary)]">
                <strong className="text-[var(--color-text-primary)] inline-flex items-center gap-1 mr-1">
                  <BookOpen size={13} /> Hands-On Lab:
                </strong>
                {track.exercise}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {track.recommendedTools.map((tool) => (
                  <Link
                    key={tool.to}
                    to={tool.to}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium hover:border-[var(--color-accent-primary)]"
                  >
                    {tool.label} <ArrowRight size={12} />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs text-[var(--color-text-muted)]">
          Independent study roadmap — verify current exam availability, renewal rules, and official objectives directly on Microsoft Learn. Fabric Master never hosts exam dumps or leaked questions.
        </p>
      </main>
      <Footer />
    </div>
  );
}
