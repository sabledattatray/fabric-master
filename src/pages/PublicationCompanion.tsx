import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import {
  PUBLICATIONS_REGISTRY,
  AUTHOR_PROFILE,
  INDEPENDENCE_DISCLAIMER,
} from "../data/publications";

export function PublicationCompanion() {
  const pub = PUBLICATIONS_REGISTRY[0];
  const companionUrl = `https://fabric.dattasable.com/publications/${pub.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: pub.title,
      description: pub.summary,
      image: `https://fabric.dattasable.com${pub.featuredImage}`,
      datePublished: pub.publicationDate,
      dateModified: pub.lastReviewedDate,
      author: {
        "@type": "Person",
        "@id": AUTHOR_PROFILE.personEntityId,
        name: AUTHOR_PROFILE.name,
        url: "https://fabric.dattasable.com/authors/datta-sable",
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": companionUrl },
      isBasedOn: pub.originalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://fabric.dattasable.com" },
        { "@type": "ListItem", position: 2, name: "Publications", item: "https://fabric.dattasable.com/publications" },
        { "@type": "ListItem", position: 3, name: pub.title, item: companionUrl },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="From Power BI Semantic Models to AI Agents: Companion Guide | Fabric Master"
        description={pub.summary}
        url={companionUrl}
        image={pub.featuredImage}
        imageAlt={pub.featuredImageAlt}
        article
        publishedAt={pub.publicationDate}
        modifiedAt={pub.lastReviewedDate}
        schema={schema}
      />
      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <Link
          to="/publications"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <ArrowLeft size={15} /> All Publications
        </Link>

        <header className="space-y-4 border-b border-[var(--color-border)] pb-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            COMPANION ARCHITECTURE BRIEF · {pub.publisherName}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            {pub.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-secondary)]">
            <span>
              By{" "}
              <Link to="/authors/datta-sable" className="font-semibold text-[var(--color-accent-primary)] hover:underline">
                {AUTHOR_PROFILE.name}
              </Link>
            </span>
            <span>·</span>
            <time dateTime={pub.publicationDate}>Published {pub.publicationDate}</time>
            <span>·</span>
            <span>Originally published on Microsoft Fabric Community (IQ Community Blog)</span>
          </div>
          <div className="pt-1">
            <a
              href={pub.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold bg-[var(--color-action)] text-[var(--color-action-text)]"
            >
              Read Original Article on Microsoft Fabric Community
              <ExternalLink size={14} />
            </a>
          </div>
        </header>

        <figure className="rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
          <img
            src={pub.featuredImage}
            alt={pub.featuredImageAlt}
            className="w-full aspect-video object-cover"
          />
          <figcaption className="px-4 py-2.5 text-xs text-[var(--color-text-muted)] border-t border-[var(--color-border)]">
            Companion architecture brief for Datta Sable&apos;s IQ Community Blog publication.
          </figcaption>
        </figure>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
          <h2 className="text-xl font-semibold">Editorial Summary</h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{pub.summary}</p>
        </section>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
          <h2 className="text-xl font-semibold">Engineering Problem Statement</h2>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            When natural-language AI agents query raw database tables directly, they frequently misinterpret business definitions (for example, net vs gross collections, delinquency aging buckets, or historical entity relationships). Connecting agents to governed Power BI semantic models, Fabric IQ ontologies, and Model Context Protocol (MCP) tools establishes deterministic KPI logic, explicit relationships, and role-based security boundaries.
          </p>
        </section>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
          <h2 className="text-xl font-semibold">Key Architectural Takeaways</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--color-text-secondary)]">
            <li>
              <strong>Semantic Models as AI Contracts:</strong> Verified DAX measures and star-schema relationships eliminate metric hallucination across business domains.
            </li>
            <li>
              <strong>Fabric IQ Ontologies:</strong> Domain entities and historical relationships clarify ambiguous user prompts in regulated domains like financial services collections.
            </li>
            <li>
              <strong>Governed Access via MCP &amp; Data Agents:</strong> Tool interfaces expose deterministic query capabilities while respecting Row-Level Security (RLS) and OneLake permissions.
            </li>
            <li>
              <strong>Data Quality &amp; Capacity Readiness:</strong> Accurate AI responses depend on clean Silver/Gold Delta tables and sufficient interactive Capacity Units (CUs) for concurrent agent queries.
            </li>
          </ul>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3">
            <h3 className="font-semibold">Related Fabric Master Tools</h3>
            <ul className="space-y-2 text-sm">
              {pub.relatedTools.map((tool) => (
                <li key={tool.href}>
                  <Link
                    to={tool.href}
                    className="inline-flex items-center gap-1.5 text-[var(--color-accent-primary)] hover:underline"
                  >
                    {tool.label} <ArrowRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3">
            <h3 className="font-semibold">Related Technical Guides</h3>
            <ul className="space-y-2 text-sm">
              {pub.relatedGuides.map((guide) => (
                <li key={guide.href}>
                  <Link
                    to={guide.href}
                    className="inline-flex items-center gap-1.5 text-[var(--color-accent-primary)] hover:underline"
                  >
                    {guide.label} <ArrowRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2 text-xs text-[var(--color-text-muted)]">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--color-text-secondary)]">
            <ShieldCheck size={14} /> Attribution &amp; Transparency Disclosure
          </div>
          <p>
            This companion page provides an original engineering summary and architectural context. The complete article is published on the{" "}
            <a href={pub.originalUrl} target="_blank" rel="noopener noreferrer" className="underline text-[var(--color-accent-primary)]">
              Microsoft Fabric Community IQ Community Blog
            </a>
            . {INDEPENDENCE_DISCLAIMER}
          </p>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
