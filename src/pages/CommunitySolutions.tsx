import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import { ACCEPTED_SOLUTIONS, COMMUNITY_PROFILE_SNAPSHOT, INDEPENDENCE_DISCLAIMER } from "../data/publications";

export function CommunitySolutions() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Verified Accepted Solutions | Microsoft Fabric Community | Fabric Master"
        description="Verified accepted solutions contributed by Datta Sable on the Microsoft Fabric Community forum for workspace permissions, SQLMI CDC mirroring, and OneLake storage."
        url="https://fabric.dattasable.com/community/solutions"
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <Link
          to="/community"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <ArrowLeft size={15} /> Community Hub
        </Link>

        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-success)]">
            <CheckCircle2 size={15} aria-hidden="true" />
            VERIFIED ACCEPTED SOLUTIONS ({COMMUNITY_PROFILE_SNAPSHOT.acceptedSolutions})
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Microsoft Fabric Accepted Solutions
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Contributions verified as Accepted Solutions on{" "}
            <a
              href={COMMUNITY_PROFILE_SNAPSHOT.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent-primary)] underline"
            >
              Datta Sable&apos;s Microsoft Fabric Community profile
            </a>{" "}
            (verified {COMMUNITY_PROFILE_SNAPSHOT.lastVerifiedDate}).
          </p>
        </header>

        <div className="space-y-4">
          {ACCEPTED_SOLUTIONS.map((sol) => (
            <article
              key={sol.id}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-success)] font-semibold">
                  <CheckCircle2 size={12} /> {sol.status}
                </span>
                <span className="text-[var(--color-text-muted)]">{sol.technology} · {sol.date}</span>
              </div>
              <h2 className="text-lg font-semibold">{sol.questionTitle}</h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                <strong>Problem:</strong> {sol.problemSummary}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                <strong>Solution:</strong> {sol.solutionSummary}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  to={sol.relatedResource.href}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                >
                  Related Resource: {sol.relatedResource.label} <ArrowRight size={12} />
                </Link>
                <a
                  href={sol.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  View Accepted Solution <ExternalLink size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <aside className="text-xs text-[var(--color-text-muted)]">{INDEPENDENCE_DISCLAIMER}</aside>
      </main>
      <Footer />
    </div>
  );
}
