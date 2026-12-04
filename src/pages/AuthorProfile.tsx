import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Github, Globe, Linkedin, Award } from "lucide-react";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import {
  AUTHOR_PROFILE,
  COMMUNITY_PROFILE_SNAPSHOT,
  PUBLICATIONS_REGISTRY,
  INDEPENDENCE_DISCLAIMER,
} from "../data/publications";

export function AuthorProfile() {
  const authorUrl = "https://fabric.dattasable.com/authors/datta-sable";

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: authorUrl,
      mainEntity: {
        "@type": "Person",
        "@id": AUTHOR_PROFILE.personEntityId,
        name: AUTHOR_PROFILE.name,
        description: AUTHOR_PROFILE.shortBio,
        image: `https://fabric.dattasable.com${AUTHOR_PROFILE.photo}`,
        url: authorUrl,
        sameAs: [
          AUTHOR_PROFILE.links.website,
          AUTHOR_PROFILE.links.github,
          AUTHOR_PROFILE.links.linkedin,
          AUTHOR_PROFILE.links.community,
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://fabric.dattasable.com" },
        { "@type": "ListItem", position: 2, name: "Datta Sable", item: authorUrl },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <SEO
        title="Datta Sable — Creator of Fabric Master | Fabric Master"
        description={AUTHOR_PROFILE.shortBio}
        url={authorUrl}
        image={AUTHOR_PROFILE.photo}
        schema={schema}
      />
      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <img
            src={AUTHOR_PROFILE.photo}
            alt="Datta Sable — Creator of Fabric Master"
            className="w-24 h-24 rounded-full object-cover border border-[var(--color-border)] shrink-0"
          />
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
              FOUNDER &amp; AUTHOR PROFILE
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Datta Sable — Creator of Fabric Master
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {AUTHOR_PROFILE.shortBio}
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs">
              <a
                href={AUTHOR_PROFILE.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-accent-primary)]"
              >
                <Globe size={13} /> dattasable.com <ExternalLink size={11} />
              </a>
              <a
                href={AUTHOR_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-accent-primary)]"
              >
                <Github size={13} /> GitHub <ExternalLink size={11} />
              </a>
              <a
                href={AUTHOR_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-accent-primary)]"
              >
                <Linkedin size={13} /> LinkedIn <ExternalLink size={11} />
              </a>
              <a
                href={AUTHOR_PROFILE.links.community}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-accent-primary)]"
              >
                <Award size={13} /> Fabric Community ({COMMUNITY_PROFILE_SNAPSHOT.rank}) <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
            <h2 className="text-lg font-semibold">Technical Focus Areas</h2>
            <div className="flex flex-wrap gap-2">
              {AUTHOR_PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="text-xs px-2.5 py-1 rounded-lg bg-[var(--color-surface-elevated)] border border-[var(--color-border)]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
            <h2 className="text-lg font-semibold">Community Snapshot</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              <strong>{COMMUNITY_PROFILE_SNAPSHOT.rank}</strong> · {COMMUNITY_PROFILE_SNAPSHOT.totalPosts} posts · {COMMUNITY_PROFILE_SNAPSHOT.acceptedSolutions} accepted solutions · {COMMUNITY_PROFILE_SNAPSHOT.publishedArticles} IQ Community Blog article (verified {COMMUNITY_PROFILE_SNAPSHOT.lastVerifiedDate}).
            </p>
            <Link
              to="/community"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
            >
              View Community Contributions <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
          <h2 className="text-lg font-semibold">Featured Publications</h2>
          <div className="space-y-3">
            {PUBLICATIONS_REGISTRY.map((pub) => (
              <div
                key={pub.id}
                className="flex flex-wrap items-center justify-between gap-3 py-2 border-b border-[var(--color-border)] last:border-b-0"
              >
                <div>
                  <div className="text-sm font-semibold">{pub.title}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">
                    {pub.publisherName} · {pub.publicationDate}
                  </div>
                </div>
                {pub.companionPath && (
                  <Link
                    to={pub.companionPath}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                  >
                    Read <ArrowRight size={12} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        <aside className="text-xs text-[var(--color-text-muted)]">{INDEPENDENCE_DISCLAIMER}</aside>
      </main>
      <Footer />
    </div>
  );
}
