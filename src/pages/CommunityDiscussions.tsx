import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, MessageSquare } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import { TECHNICAL_DISCUSSIONS, INDEPENDENCE_DISCLAIMER } from "../data/publications";

export function CommunityDiscussions() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Technical Discussions | Datta Sable | Fabric Master"
        description="Selected Microsoft Fabric Community architectural discussions by Datta Sable covering Direct Lake vs Import Mode, Warehouse Polaris architecture, and Data Science."
        url="https://fabric.dattasable.com/community/discussions"
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <Link
          to="/community"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <ArrowLeft size={15} /> Community Hub
        </Link>

        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <MessageSquare size={15} aria-hidden="true" />
            COMMUNITY DISCUSSIONS
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Technical Discussions on Microsoft Fabric
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Original summaries of engineering discussions contributed on the Microsoft Fabric Community forum. These are community forum threads, not peer-reviewed publications.
          </p>
        </header>

        <div className="space-y-4">
          {TECHNICAL_DISCUSSIONS.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--color-accent-primary)]">{item.category}</span>
                <span className="text-[var(--color-text-muted)]">{item.date}</span>
              </div>
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  to={item.relatedResource.href}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                >
                  Related Tool/Guide: {item.relatedResource.label} <ArrowRight size={12} />
                </Link>
                <a
                  href={item.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  View Original Discussion <ExternalLink size={12} />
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
