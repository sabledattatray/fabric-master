import React, { useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import { ArrowLeft, ArrowUpRight, ChevronDown, Clock3 } from "lucide-react";
import { BLOG_POSTS, getBlogPostReadMinutes, getBlogPostWordCount } from "../data/blog-posts";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function headingSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function plainText(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) return children.map(plainText).join("");
  return "";
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  const tocItems = [...post.content.matchAll(/^##\s+(.+)$/gm)].map((match) => ({
    title: match[1].trim(),
    id: headingSlug(match[1].trim()),
  }));
  const mobileTocRef = useRef<HTMLDetailsElement>(null);
  const headingIndex = useRef(0);
  headingIndex.current = 0;

  const renderTableOfContents = (isMobileToc: boolean) => (
    <aside className="fabric-blog-post-aside" aria-label="Article contents">
      <details
        className="fabric-blog-toc-disclosure"
        open={!isMobileToc}
        ref={isMobileToc ? mobileTocRef : undefined}
      >
        <summary className="fabric-blog-toc-heading">
          <span>ON THIS PAGE</span>
          <span className="fabric-blog-toc-summary-end">
            <span className="fabric-blog-toc-count">
              {String(tocItems.length).padStart(2, "0")} SECTIONS
            </span>
            <ChevronDown size={16} aria-hidden="true" className="fabric-blog-toc-chevron" />
          </span>
        </summary>
        <nav aria-label="Table of contents" className="fabric-blog-toc-nav">
          <ol>
            {tocItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={isMobileToc ? () => {
                    if (mobileTocRef.current) mobileTocRef.current.open = false;
                  } : undefined}
                >
                  <span className="fabric-blog-toc-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="fabric-blog-toc-footer">
          <span>
            {getBlogPostWordCount(post).toLocaleString()} words · {getBlogPostReadMinutes(post)} min read
          </span>
          <Link to="/docs">
            Fabric documentation <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </details>
    </aside>
  );

  const postUrl = `https://fabric.dattasable.com/blog/${post.slug}`;
  const imageUrl = post.featuredImage
    ? `https://fabric.dattasable.com${post.featuredImage}`
    : undefined;
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: imageUrl ? [imageUrl] : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: "Datta Sable",
      url: "https://dattasable.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Fabric Master",
      url: "https://fabric.dattasable.com",
      logo: {
        "@type": "ImageObject",
        url: "https://fabric.dattasable.com/favicon.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount: getBlogPostWordCount(post),
    inLanguage: "en",
  };

  return (
    <div className="fabric-blog-page fabric-blog-post-page">
      <SEO
        title={post.metaTitle}
        description={post.description}
        keywords={post.keywords.join(", ")}
        url={postUrl}
        image={post.featuredImage || null}
        imageAlt={post.imageAlt}
        article
        publishedAt={post.publishedAt}
        modifiedAt={post.updatedAt}
        schema={blogPostingSchema}
      />
      <main className="fabric-blog-post-container">
        <Link to="/blog" className="fabric-blog-back">
          <ArrowLeft size={15} aria-hidden="true" />
          All articles
        </Link>
        <article>
          <header className="fabric-blog-post-header">
            <div className="fabric-blog-eyebrow">{post.category}</div>
            <h1>{post.title}</h1>
            <p className="fabric-blog-post-deck">{post.description}</p>
            <div className="fabric-blog-post-meta">
              <span>
                By <Link to="/about">Datta Sable</Link>
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span className="fabric-blog-read-time">
                <Clock3 size={14} aria-hidden="true" />
                {getBlogPostReadMinutes(post)} min read
              </span>
            </div>
          </header>

  <div className="fabric-blog-mobile-toc">{renderTableOfContents(true)}</div>

          {post.featuredImage && (
            <figure className="fabric-blog-post-figure">
              <img
                src={post.featuredImage}
                alt={post.imageAlt}
                width="1536"
                height="1024"
                fetchPriority="high"
              />
              <figcaption>
                Fabric Master — independent Microsoft Fabric engineering and FinOps workbench.
              </figcaption>
            </figure>
          )}

          <div className="fabric-blog-post-layout">
            <div className="fabric-blog-content">
              <Markdown
                components={{
                  h2: ({ node: _node, children, ...props }) => {
                    const headingId = tocItems[headingIndex.current++]?.id ?? headingSlug(plainText(children));
                    return <h2 id={headingId} {...props}>{children}</h2>;
                  },
                  h3: ({ node, ...props }) => <h3 {...props} />,
                  p: ({ node, ...props }) => <p {...props} />,
                  ul: ({ node, ...props }) => <ul {...props} />,
                  ol: ({ node, ...props }) => <ol {...props} />,
                  a: ({ node, href, ...props }) => (
                    <a
                      href={href}
                      target={href?.startsWith("http") ? "_blank" : undefined}
                      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                      {...props}
                    />
                  ),
                }}
              >
                {post.content}
              </Markdown>
            </div>
            <div className="fabric-blog-desktop-toc">{renderTableOfContents(false)}</div>
          </div>
          <footer className="fabric-blog-post-footer">
            <div>
              <span>Written by</span>
              <strong>Datta Sable</strong>
              <p>Independent Microsoft Fabric engineering and FinOps.</p>
            </div>
            <Link to="/blog">More engineering articles <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}
