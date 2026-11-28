import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import { BLOG_POSTS, getBlogPostReadMinutes } from "../data/blog-posts";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Fabric Master Engineering Blog",
  description:
    "Practical Microsoft Fabric engineering articles on capacity, architecture, semantic models, and FinOps.",
  url: "https://fabric.dattasable.com/blog",
  publisher: {
    "@type": "Organization",
    name: "Fabric Master",
    url: "https://fabric.dattasable.com",
  },
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `https://fabric.dattasable.com/blog/${post.slug}`,
    datePublished: post.publishedAt,
  })),
};

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogIndex() {
  return (
    <div className="fabric-blog-page">
      <SEO
        title="Microsoft Fabric Engineering Blog | Fabric Master"
        description="Practical Microsoft Fabric guides from Datta Sable on capacity planning, throttling, Lakehouse and Warehouse architecture, Direct Lake, and Data Factory costs."
        keywords="Microsoft Fabric blog, Fabric capacity planning, Fabric architecture, Direct Lake, Fabric FinOps, Data Factory pipelines"
        image={BLOG_POSTS[0].featuredImage || null}
        imageAlt="Fabric Master Microsoft Fabric engineering and FinOps workbench cover"
        schema={blogSchema}
      />
      <main className="fabric-blog-container">
        <header className="fabric-blog-header">
          <div className="fabric-blog-eyebrow">
            <BookOpen size={15} aria-hidden="true" />
            FIELD NOTES FOR FABRIC ENGINEERS
          </div>
          <h1>Microsoft Fabric Engineering Blog</h1>
          <p>
            Practical, source-backed guidance for planning capacity, designing
            data platforms, and understanding the behavior of real Fabric
            workloads.
          </p>
          <div className="fabric-blog-proof">
            <span>Independent engineering perspective</span>
            <span>Primary Microsoft references</span>
            <span>Assumptions made explicit</span>
          </div>
        </header>

        <section className="fabric-blog-grid" aria-label="Fabric engineering articles">
          {BLOG_POSTS.map((post, index) => (
            <article className={`fabric-blog-card ${index === 0 ? "is-featured" : ""}`} key={post.slug}>
              <Link
                to={`/blog/${post.slug}`}
                className="fabric-blog-card-image-link"
                aria-label={`Read ${post.title}`}
                tabIndex={-1}
              >
                <img
                  src={post.featuredImage}
                  alt={post.imageAlt}
                  className="fabric-blog-card-image"
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  width="1536"
                  height="1024"
                />
                <span className="fabric-blog-image-wash" aria-hidden="true" />
                <span className="fabric-blog-card-category">{post.category}</span>
              </Link>
              <div className="fabric-blog-card-body">
                <div className="fabric-blog-card-meta">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span aria-hidden="true">·</span>
                  <span className="fabric-blog-read-time">
                    <Clock3 size={13} aria-hidden="true" />
                    {getBlogPostReadMinutes(post)} min read
                  </span>
                </div>
                <h2>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.description}</p>
                <Link className="fabric-blog-read-link" to={`/blog/${post.slug}`}>
                  Read the article <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <aside className="fabric-blog-disclosure">
          <span className="fabric-blog-disclosure-icon" aria-hidden="true">
            <BookOpen size={18} />
          </span>
          <p>
            Fabric guidance changes as the service evolves. Each article links
            to primary Microsoft documentation; verify current product limits,
            licensing, and pricing before making a production or purchasing
            decision.
          </p>
          <Link to="/docs">
            Explore the documentation <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
