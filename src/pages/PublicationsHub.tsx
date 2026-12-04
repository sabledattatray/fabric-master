import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, BookOpen } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import {
  PUBLICATIONS_REGISTRY,
  INDEPENDENCE_DISCLAIMER,
  AUTHOR_PROFILE,
} from "../data/publications";

export function PublicationsHub() {
  const [platformFilter, setPlatformFilter] = useState<"all" | "external" | "local">("all");
  const [topicFilter, setTopicFilter] = useState<string>("All");

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    for (const pub of PUBLICATIONS_REGISTRY) {
      for (const t of pub.topics) set.add(t);
    }
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    return PUBLICATIONS_REGISTRY.filter((pub) => {
      const matchPlatform =
        platformFilter === "all" ||
        (platformFilter === "external" && pub.isExternal) ||
        (platformFilter === "local" && !pub.isExternal);
      const matchTopic = topicFilter === "All" || pub.topics.includes(topicFilter);
      return matchPlatform && matchTopic;
    });
  }, [platformFilter, topicFilter]);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Technical Publications by Datta Sable",
      url: "https://fabric.dattasable.com/publications",
      description:
        "Microsoft Fabric technical publications by Datta Sable covering Fabric IQ, Power BI semantic models, architecture, and governed AI.",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: PUBLICATIONS_REGISTRY.map((pub, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: pub.title,
        url: pub.isExternal
          ? `https://fabric.dattasable.com${pub.companionPath || "/publications"}`
          : pub.originalUrl,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://fabric.dattasable.com" },
        { "@type": "ListItem", position: 2, name: "Publications", item: "https://fabric.dattasable.com/publications" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Microsoft Fabric Technical Publications | Datta Sable | Fabric Master"
        description="Explore Microsoft Fabric technical publications by Datta Sable, covering Fabric IQ, Power BI semantic models, enterprise architecture, data engineering and governed AI."
        url="https://fabric.dattasable.com/publications"
        schema={schema}
      />
      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
            <BookOpen size={15} aria-hidden="true" />
            TECHNICAL PUBLICATIONS
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Technical Publications by Datta Sable
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-3xl">
            Verified external community publications and original engineering guides. External Microsoft Fabric Community articles are clearly labeled and link directly to their original permalinks.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-[var(--color-text-muted)] pt-1">
            <Link to="/authors/datta-sable" className="text-[var(--color-accent-primary)] hover:underline">
              Author Profile: {AUTHOR_PROFILE.name}
            </Link>
            <Link to="/community" className="text-[var(--color-accent-primary)] hover:underline">
              Microsoft Fabric Community Contributions
            </Link>
          </div>
        </header>

        <div className="flex flex-wrap gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Publications" },
                { id: "external", label: "Microsoft Fabric Community" },
                { id: "local", label: "Fabric Master Original" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPlatformFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  platformFilter === opt.id
                    ? "bg-[var(--color-action)] text-[var(--color-action-text)] border-transparent"
                    : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            aria-label="Filter by topic"
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs"
          >
            {allTopics.map((topic) => (
              <option key={topic} value={topic}>
                Topic: {topic}
              </option>
            ))}
          </select>
        </div>

        <section className="grid gap-6 md:grid-cols-2">
          {filtered.map((pub) => (
            <article
              key={pub.id}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <img
                  src={pub.featuredImage}
                  alt={pub.featuredImageAlt}
                  className="w-full aspect-video object-cover border-b border-[var(--color-border)]"
                  loading="lazy"
                />
                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--color-accent-primary)]">
                      {pub.publisherName}
                    </span>
                    <time className="text-[var(--color-text-muted)] tabular-nums">
                      {pub.publicationDate}
                    </time>
                  </div>
                  <h2 className="text-lg font-bold leading-snug">{pub.title}</h2>
                  <p className="text-sm text-[var(--color-text-secondary)] line-clamp-3">
                    {pub.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pub.topics.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3 bg-[var(--color-surface-elevated)]">
                {pub.companionPath && (
                  <Link
                    to={pub.companionPath}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                  >
                    {pub.isExternal ? "Read Companion Guide" : "Read Article"}
                    <ArrowRight size={13} />
                  </Link>
                )}
                <a
                  href={pub.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  Original Article
                  <ExternalLink size={12} />
                </a>
              </div>
            </article>
          ))}
        </section>

        <aside className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-xs text-[var(--color-text-muted)]">
          {INDEPENDENCE_DISCLAIMER}
        </aside>
      </main>
      <Footer />
    </div>
  );
}
