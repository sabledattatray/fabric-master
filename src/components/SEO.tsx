import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useEnglishText } from "../lib/english";

const SITE_ORIGIN = "https://fabric.dattasable.com";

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
  articleSection?: string;
  imageWidth?: number;
  imageHeight?: number;
  breadcrumbs?: Array<{ name: string; item: string }>;
}

export function SEO({
  title,
  description,
  keywords,
  type = "website",
  url = "https://fabric.dattasable.com",
  image = "https://fabric.dattasable.com/og-banner-v5.jpg",
  imageAlt,
  publishedAt,
  modifiedAt,
  robots,
  noindex = false,
  schema,
  article = false,
  articleSection,
  imageWidth,
  imageHeight,
  breadcrumbs,
}: SEOProps) {
  const { t } = useEnglishText();
  const location = useLocation();

  const defaultTitle = t(
    "Fabric Master | The Open Source Microsoft Fabric Engineering Platform",
  );
  const translatedTitle = title ? t(title) : "";
  const siteTitle = title
    ? translatedTitle.includes("Fabric Master")
      ? translatedTitle
      : `${translatedTitle} | Fabric Master`
    : defaultTitle;

  const defaultDescription =
    "Fabric Master by Datta Sable is the complete open-source platform for Microsoft Fabric capacity planning, FinOps, architecture design, pricing estimation, migration planning, and performance optimization.";
  const finalDescription = description ? t(description) : t(defaultDescription);

  const currentUrl =
    url === "https://fabric.dattasable.com"
      ? location.pathname === "/"
        ? SITE_ORIGIN
        : new URL(location.pathname, SITE_ORIGIN).href
      : url;
  const finalImage = image
    ? image.startsWith("http")
      ? image
      : `https://fabric.dattasable.com${image.startsWith("/") ? "" : "/"}${image}`
    : undefined;

  // Keep English document metadata in sync with the active route.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = siteTitle;
      document.documentElement.lang = "en";
    }
  }, [siteTitle]);

  // Robots directive calculation
  const finalRobots =
    noindex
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
    email: "info@dattasable.com",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "technical support",
      email: "info@dattasable.com",
      url: "https://dattasable.com",
    },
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
    itemListElement: breadcrumbs?.length
      ? breadcrumbs.map((crumb, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: crumb.name,
          item: crumb.item,
        }))
      : [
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
      inLanguage: "en",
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

  const resolvedImageWidth =
    imageWidth ?? (image === "https://fabric.dattasable.com/og-banner-v5.jpg" ? 1024 : undefined);
  const resolvedImageHeight =
    imageHeight ?? (image === "https://fabric.dattasable.com/og-banner-v5.jpg" ? 576 : undefined);
  const resolvedImageType = finalImage?.endsWith(".jpg") || finalImage?.endsWith(".jpeg")
    ? "image/jpeg"
    : finalImage?.endsWith(".png")
      ? "image/png"
      : finalImage?.endsWith(".webp")
        ? "image/webp"
        : undefined;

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
      <meta property="og:locale" content="en_US" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={article ? "article" : type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={finalDescription} />
      {finalImage && <meta property="og:image" content={finalImage} />}
      {finalImage && resolvedImageType && <meta property="og:image:type" content={resolvedImageType} />}
      {finalImage && resolvedImageWidth && <meta property="og:image:width" content={String(resolvedImageWidth)} />}
      {finalImage && resolvedImageHeight && <meta property="og:image:height" content={String(resolvedImageHeight)} />}
      {finalImage && imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      {article && publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {article && modifiedAt && (
        <meta property="article:modified_time" content={modifiedAt} />
      )}
      {article && articleSection && (
        <meta property="article:section" content={articleSection} />
      )}
      {article && <meta property="article:author" content="Datta Sable" />}
      <meta property="og:site_name" content="Fabric Master" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={finalDescription} />
      {finalImage && <meta name="twitter:image" content={finalImage} />}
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
