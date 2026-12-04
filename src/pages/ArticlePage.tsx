import React, { useMemo } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import Markdown from "react-markdown";
import { ArrowLeft } from "lucide-react";
import { ARTICLES } from "../data/articles";
import { SEO } from "../components/SEO";
import { Footer } from "../components/Footer";
import { useEnglishText } from "../lib/english";

export function ArticlePage() {
  const { articleId } = useParams();
  const { t } = useEnglishText();

  const article = useMemo(() => {
    return ARTICLES.find((a) => a.id === articleId);
  }, [articleId]);

  const articleSchema = useMemo(() => {
    if (!article) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      inLanguage: "en",
      headline: t(article.title),
      description: t(article.description),
      author: {
        "@type": "Person",
        name: "Datta Sable",
      },
      publisher: {
        "@type": "Organization",
        name: "Fabric Master",
        logo: {
          "@type": "ImageObject",
          url: "https://fabric.dattasable.com/favicon.svg",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `https://fabric.dattasable.com/docs/${articleId}`,
      },
    };
  }, [article, t, articleId]);

  if (!article) {
    return <Navigate to="/docs" replace />;
  }

  return (
    <div className="h-full overflow-y-auto flex flex-col items-center">
      <SEO
        title={t(article.metaTitle || article.title)}
        description={t(article.description)}
        keywords={`Microsoft Fabric, ${article.category}, Capacity, Fabric Master, ${t(article.title)}`}
        type="article"
        article={true}
        image={article.featuredImage}
        imageAlt={article.imageAlt}
        noindex={article.referenceOnly === true}
        url={`https://fabric.dattasable.com/docs/${articleId}`}
        schema={articleSchema}
      />
      <div className="w-full max-w-4xl p-6 md:p-10 flex-1">
        <Link
          to="/docs"
          className="inline-flex items-center text-sm text-[#8b949e] hover:text-[#58a6ff] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("Back to Documentation")}
        </Link>

        <div className="mb-10 pb-8 border-b border-[#30363d]">
          <div className="text-sm text-[#58a6ff] font-medium mb-2">
            {t(article.category)}
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-4">
            {t(article.title)}
          </h1>
          <p className="text-xl text-[#8b949e] leading-relaxed">
            {t(article.description)}
          </p>
        </div>

        {article.featuredImage && (
          <figure className="mb-10 rounded-xl overflow-hidden border border-[var(--color-border)] bg-[#090D14]">
            <img
              src={article.featuredImage}
              alt={article.imageAlt || t(article.title)}
              className="w-full h-auto block"
              loading="eager"
            />
          </figure>
        )}

        <div lang="en" className="prose prose-invert prose-blue max-w-none">
          <div className="markdown-body text-[#c9d1d9] leading-relaxed space-y-6">
            <Markdown
              components={{
                h2: ({ node: _node, ...props }) => (
                  <h2
                    className="text-2xl font-display font-bold text-white mt-10 mb-4 border-b border-[#30363d] pb-2"
                    {...props}
                  />
                ),
                h3: ({ node: _node, ...props }) => (
                  <h3
                    className="text-xl font-display font-semibold text-white mt-8 mb-4"
                    {...props}
                  />
                ),
                p: ({ node: _node, ...props }) => (
                  <p className="mb-4 text-base" {...props} />
                ),
                ul: ({ node: _node, ...props }) => (
                  <ul className="list-disc pl-6 mb-6 space-y-2" {...props} />
                ),
                ol: ({ node: _node, ...props }) => (
                  <ol className="list-decimal pl-6 mb-6 space-y-2" {...props} />
                ),
                li: ({ node: _node, ...props }) => (
                  <li className="text-base" {...props} />
                ),
                strong: ({ node: _node, ...props }) => (
                  <strong className="font-semibold text-white" {...props} />
                ),
                em: ({ node: _node, ...props }) => (
                  <em className="italic" {...props} />
                ),
              }}
            >
              {article.content}
            </Markdown>
          </div>
        </div>
      </div>
      <div className="w-full max-w-5xl mx-auto mt-12">
        <Footer />
      </div>
    </div>
  );
}
