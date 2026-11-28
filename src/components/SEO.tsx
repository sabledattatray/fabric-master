import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LANGUAGES,
  hasLocalizedSearchContent,
  languageInfo,
  localizedUrl,
} from "../lib/localization";
import { ROUTE_META } from "./LocaleSEO";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  type?: string;
  url?: string;
  image?: string | null;
  imageAlt?: string;
  publishedAt?: string;
  modifiedAt?: string;
  robots?: string;
  noindex?: boolean;
  schema?: Record<string, any> | Record<string, any>[];
  article?: boolean;
}

export function SEO({
  title,
  description,
  keywords,
  type = "website",
  url = "https://fabric.dattasable.com",
  image = "https://fabric.dattasable.com/og-image.jpg",
  imageAlt,
  publishedAt,
  modifiedAt,
  robots,
  noindex = false,
  schema,
  article = false,
}: SEOProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const language = languageInfo(i18n.resolvedLanguage || i18n.language);
  const localized = language.code !== "en";
  const searchReady = hasLocalizedSearchContent(location.pathname);
  const routeMeta = ROUTE_META[location.pathname];
  const localizedTitle =
    (localized || searchReady) && routeMeta ? t(routeMeta.title) : undefined;
  const localizedDescription =
    (localized || searchReady) && routeMeta?.description
      ? t(routeMeta.description)
      : undefined;
  const defaultTitle = t(
    "Fabric Master | The Open Source Microsoft Fabric Engineering Platform",
  );
  const translatedTitle = localizedTitle || (title ? t(title) : "");
  const siteTitle = title
    ? translatedTitle.includes("Fabric Master")
      ? translatedTitle
      : `${translatedTitle} | Fabric Master`
    : defaultTitle;

  const defaultDescription =
    "Fabric Master by Datta Sable is the complete open-source platform for Microsoft Fabric capacity planning, FinOps, architecture design, pricing estimation, migration planning, and performance optimization.";
  const finalDescription =
    localizedDescription ||
    (description ? t(description) : t(defaultDescription));

  const currentUrl = localizedUrl(
    location.pathname,
    localized && searchReady ? language.code : "en",
  );
  const finalImage = image
    ? image.startsWith("http")
      ? image
      : `https://fabric.dattasable.com${image.startsWith("/") ? "" : "/"}${image}`
    : undefined;

  // Keep document.title reactively updated on language or route change
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = siteTitle;
      document.documentElement.lang = languageInfo(i18n.language).tag;
    }
  }, [siteTitle, i18n.language]);

  // Robots directive calculation
  const finalRobots =
    noindex || (localized && !searchReady)
      ? "noindex, follow"
      : robots ||
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Fabric Master",
    url: "https://fabric.dattasable.com",
    logo: "https://fabric.dattasable.com/favicon.svg",
    sameAs: [
      "https://github.com/sabledattatray/fabric-master",
      "https://dattasable.com",
      "https://www.linkedin.com/in/dattasable/",
    ],
    founder: {
      "@type": "Person",
      name: "Datta Sable",
      jobTitle: "Data Platform Architect & Microsoft Fabric Engineer",
      url: "https://dattasable.com",
    },
  };

  // Base Schemas
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Fabric Master",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: finalDescription,
    author: {
      "@type": "Person",
      name: "Datta Sable",
      url: "https://dattasable.com",
    },
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Datta Sable",
    jobTitle: [
      "Microsoft Fabric Engineer",
      "Data Platform Architect",
      "Open Source Developer",
    ],
    url: "https://dattasable.com",
    sameAs: [
      "https://github.com/sabledattatray",
      "https://www.linkedin.com/in/dattasable/",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Fabric Master",
    url: "https://fabric.dattasable.com",
    author: personSchema,
    potentialAction: {
      "@type": "SearchAction",
      target: "https://fabric.dattasable.com/docs?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t("Home"),
        item: "https://fabric.dattasable.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: translatedTitle || t("Platform"),
        item: currentUrl,
      },
    ],
  };

  const schemasToRender: any[] = [
    websiteSchema,
    organizationSchema,
    softwareSchema,
    personSchema,
    breadcrumbSchema,
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": currentUrl,
      url: currentUrl,
      inLanguage: language.tag,
      name: siteTitle,
      description: finalDescription,
    },
  ];
  if (schema) {
    if (Array.isArray(schema)) {
      schemasToRender.push(...schema);
    } else {
      schemasToRender.push(schema);
    }
  }

  const finalKeywords = keywords || "Microsoft Fabric, Fabric Master";

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="title" content={siteTitle} />
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      <meta name="robots" content={finalRobots} />
      <meta name="author" content="Datta Sable" />
      <link rel="canonical" href={currentUrl} />
      {searchReady &&
        LANGUAGES.map((item) => (
          <link
            key={item.code}
            rel="alternate"
            hrefLang={item.tag}
            href={localizedUrl(location.pathname, item.code)}
          />
        ))}
      {searchReady && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={localizedUrl("/", "en")}
        />
      )}
      <meta property="og:locale" content={language.ogLocale} />
      {searchReady &&
        LANGUAGES.filter((item) => item.code !== language.code).map((item) => (
          <meta
            key={item.code}
            property="og:locale:alternate"
            content={item.ogLocale}
          />
        ))}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={article ? "article" : type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={finalDescription} />
      {finalImage && <meta property="og:image" content={finalImage} />}
      {finalImage && imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      {article && publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {article && modifiedAt && (
        <meta property="article:modified_time" content={modifiedAt} />
      )}
      {article && <meta property="article:author" content="Datta Sable" />}
      <meta property="og:site_name" content="Fabric Master" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={currentUrl} />
      <meta property="twitter:title" content={siteTitle} />
      <meta property="twitter:description" content={finalDescription} />
      {finalImage && <meta property="twitter:image" content={finalImage} />}
      {finalImage && imageAlt && (
        <meta name="twitter:image:alt" content={imageAlt} />
      )}

      {/* Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(schemasToRender)}
      </script>
    </Helmet>
  );
}
