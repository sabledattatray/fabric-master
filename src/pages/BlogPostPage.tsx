import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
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
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return plainText(children.props.children);
  }
  return "";
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  const tocItems = useMemo(
    () =>
      post
        ? [...post.content.matchAll(/^##\s+(.+)$/gm)].map((match) => ({
            title: match[1].trim(),
            id: headingSlug(match[1].trim()),
          }))
        : [],
    [post],
  );
  const mobileTocRef = useRef<HTMLDetailsElement>(null);
  const [activeHeadingId, setActiveHeadingId] = useState<string>(tocItems[0]?.id ?? "");

  useEffect(() => {
    setActiveHeadingId(tocItems[0]?.id ?? "");
    if (!tocItems.length || typeof IntersectionObserver === "undefined") return;

    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      { rootMargin: "-12% 0px -70% 0px", threshold: [0, 1] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tocItems]);

  if (!post) return <Navigate to="/blog" replace />;

  const handleTocClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    isMobileToc: boolean,
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
      setActiveHeadingId(id);
    }
    if (isMobileToc && mobileTocRef.current) {
      mobileTocRef.current.open = false;
    }
  };

  const renderTableOfContents = (isMobileToc: boolean) => (
    <aside className="fabric-blog-post-aside" aria-label="Article contents">
      <details
        className="fabric-blog-toc-disclosure"
        open={!isMobileToc}
        ref={isMobileToc ? mobileTocRef : undefined}
      >
        <summary
          className="fabric-blog-toc-heading"
          onClick={!isMobileToc ? (e) => e.preventDefault() : undefined}
        >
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
                  aria-current={activeHeadingId === item.id ? "location" : undefined}
                  onClick={(e) => handleTocClick(e, item.id, isMobileToc)}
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
        imageWidth={1672}
        imageHeight={941}
        article
        articleSection={post.category}
        publishedAt={post.publishedAt}
        modifiedAt={post.updatedAt}
        breadcrumbs={[
          { name: "Home", item: "https://fabric.dattasable.com" },
          { name: "Engineering Blog", item: "https://fabric.dattasable.com/blog" },
          { name: post.title, item: postUrl },
        ]}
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
                width="1672"
                height="941"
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
                remarkPlugins={[remarkGfm]}
                components={{
                  h2: ({ node: _node, children, ...props }) => {
                    const headingId = headingSlug(plainText(children));
                    return <h2 id={headingId} {...props}>{children}</h2>;
                  },
                  h3: ({ node: _node, ...props }) => <h3 {...props} />,
                  p: ({ node: _node, ...props }) => <p {...props} />,
                  ul: ({ node: _node, ...props }) => <ul {...props} />,
                  ol: ({ node: _node, ...props }) => <ol {...props} />,
                  a: ({ node: _node, href, ...props }) => (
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
