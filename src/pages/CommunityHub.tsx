import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Award, MessageSquare, CheckCircle2, Github } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import {
  COMMUNITY_PROFILE_SNAPSHOT,
  PUBLICATIONS_REGISTRY,
  ACCEPTED_SOLUTIONS,
  TECHNICAL_DISCUSSIONS,
  INDEPENDENCE_DISCLAIMER,
} from "../data/publications";

export function CommunityHub() {
  const featuredPub = PUBLICATIONS_REGISTRY[0];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Community Contributions | Datta Sable | Fabric Master"
        description="Explore technical discussions, verified accepted solutions, IQ Community Blog publications, and open-source contributions from Datta Sable."
        url="https://fabric.dattasable.com/community"
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <Award size={15} aria-hidden="true" />
            COMMUNITY CONTRIBUTIONS
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Microsoft Fabric Community Contributions
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Explore technical discussions, practical solutions, architectural insights and knowledge-sharing contributions from the creator of Fabric Master.
          </p>
        </header>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">
                {COMMUNITY_PROFILE_SNAPSHOT.displayName} (@{COMMUNITY_PROFILE_SNAPSHOT.username})
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Rank: <strong>{COMMUNITY_PROFILE_SNAPSHOT.rank}</strong> · Snapshot verified {COMMUNITY_PROFILE_SNAPSHOT.lastVerifiedDate}
              </p>
            </div>
            <a
              href={COMMUNITY_PROFILE_SNAPSHOT.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-[var(--color-action)] text-[var(--color-action-text)]"
            >
              View Microsoft Fabric Community Profile <ExternalLink size={14} />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-lg bg-[var(--color-surface-elevated)] p-4 border border-[var(--color-border)]">
              <div className="text-xs text-[var(--color-text-muted)]">Community Rank</div>
              <div className="text-xl font-bold mt-1">{COMMUNITY_PROFILE_SNAPSHOT.rank}</div>
            </div>
            <div className="rounded-lg bg-[var(--color-surface-elevated)] p-4 border border-[var(--color-border)]">
              <div className="text-xs text-[var(--color-text-muted)]">Total Posts</div>
              <div className="text-xl font-bold tabular-nums mt-1">{COMMUNITY_PROFILE_SNAPSHOT.totalPosts}</div>
            </div>
            <div className="rounded-lg bg-[var(--color-surface-elevated)] p-4 border border-[var(--color-border)]">
              <div className="text-xs text-[var(--color-text-muted)]">Accepted Solutions</div>
              <div className="text-xl font-bold tabular-nums mt-1">{COMMUNITY_PROFILE_SNAPSHOT.acceptedSolutions}</div>
            </div>
            <div className="rounded-lg bg-[var(--color-surface-elevated)] p-4 border border-[var(--color-border)]">
              <div className="text-xs text-[var(--color-text-muted)]">IQ Community Blog</div>
              <div className="text-xl font-bold tabular-nums mt-1">{COMMUNITY_PROFILE_SNAPSHOT.publishedArticles} Article</div>
            </div>
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">{COMMUNITY_PROFILE_SNAPSHOT.note}</p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <Link
            to="/publications"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2 hover:border-[var(--color-accent-primary)] transition-colors"
          >
            <h3 className="font-semibold">Published Articles</h3>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Featured: {featuredPub.title}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)]">
              Explore Publications <ArrowRight size={12} />
            </span>
          </Link>

          <Link
            to="/community/discussions"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2 hover:border-[var(--color-accent-primary)] transition-colors"
          >
            <h3 className="font-semibold flex items-center gap-1.5">
              <MessageSquare size={15} /> Technical Discussions ({TECHNICAL_DISCUSSIONS.length})
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Direct Lake vs Import, Polaris Warehouse architecture, Data Science, and notebooks.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)]">
              View Discussions <ArrowRight size={12} />
            </span>
          </Link>

          <Link
            to="/community/solutions"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2 hover:border-[var(--color-accent-primary)] transition-colors"
          >
            <h3 className="font-semibold flex items-center gap-1.5">
              <CheckCircle2 size={15} /> Accepted Solutions ({ACCEPTED_SOLUTIONS.length})
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Verified community solutions for workspace permissions, SQLMI CDC mirroring, and OneLake storage.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)]">
              View Accepted Solutions <ArrowRight size={12} />
            </span>
          </Link>
        </section>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-semibold flex items-center gap-2">
              <Github size={16} /> Open-Source Contributions
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Fabric Master is MIT-licensed and maintained in the open on GitHub.
            </p>
          </div>
          <Link
            to="/resources/open-source"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-primary)] hover:underline"
          >
            Open Source Hub <ArrowRight size={14} />
          </Link>
        </section>

        <aside className="text-xs text-[var(--color-text-muted)]">{INDEPENDENCE_DISCLAIMER}</aside>
      </main>
      <Footer />
    </div>
  );
}
