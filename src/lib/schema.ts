import { absoluteUrl, siteConfig } from "../config/site";
import type { ServiceDefinition } from "../data/services";
import type { CaseStudy } from "../data/case-studies";
import type { InsightArticle } from "../data/insights";

export function buildSiteGraphJsonLd() {
  const orgId = `${siteConfig.siteUrl}/#organization`;
  const personId = `${siteConfig.siteUrl}/#person`;
  const websiteId = `${siteConfig.siteUrl}/#website`;

  const hasCustomIdentity =
    siteConfig.city !== "Your City" && siteConfig.city.length > 0;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": orgId,
        name: siteConfig.brandName,
        description: siteConfig.brandTagline,
        url: siteConfig.siteUrl,
        email: siteConfig.contactEmail,
        ...(siteConfig.whatsappNumber
          ? { telephone: `+${siteConfig.whatsappNumber.replace(/\D/g, "")}` }
          : {}),
        ...(hasCustomIdentity
          ? {
              address: {
                "@type": "PostalAddress",
                addressLocality: siteConfig.city,
                addressRegion: siteConfig.region,
                addressCountry: siteConfig.countryCode,
              },
            }
          : {}),
        areaServed: [
          ...(hasCustomIdentity
            ? [
                {
                  "@type": "City",
                  name: siteConfig.city,
                },
                {
                  "@type": "State",
                  name: siteConfig.region,
                },
              ]
            : []),
          {
            "@type": "Place",
            name: siteConfig.serviceAreaLabel,
          },
        ],
        founder: { "@id": personId },
        ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Engineering, SEO & AI Automation Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Fullstack Web & Application Engineering",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Local, Technical & E-Commerce SEO",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AI Lead & Workflow Automation",
              },
            },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.ownerName,
        jobTitle: siteConfig.roleTitle,
        worksFor: { "@id": orgId },
        url: siteConfig.siteUrl,
        ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.siteUrl,
        name: siteConfig.brandName,
        description: siteConfig.brandTagline,
        publisher: { "@id": orgId },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(service: ServiceDefinition) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.categoryLabel,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    areaServed: siteConfig.serviceAreaLabel,
  };
}

export function buildArticleJsonLd(
  article: Pick<InsightArticle, "title" | "summary" | "publishedAt" | "slug">,
  basePath: "/insights" | "/work"
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: absoluteUrl(`${basePath}/${article.slug}`),
    author: {
      "@type": "Person",
      name: siteConfig.ownerName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
  };
}

export function buildCaseStudyJsonLd(study: CaseStudy) {
  return buildArticleJsonLd(
    {
      title: study.title,
      summary: study.summary,
      publishedAt: study.publishedAt,
      slug: study.slug,
    },
    "/work"
  );
}

export function buildToolJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Growth, SEO & AI Automation Audit Calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (Web Browser)",
    url: absoluteUrl("/tools/growth-audit"),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
  };
}

export function buildContactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.brandName}`,
    url: absoluteUrl("/contact"),
    description:
      "Start a conversation via WhatsApp or email for fullstack builds, local/e-commerce SEO, or AI workflow automation.",
    mainEntity: {
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      email: siteConfig.contactEmail,
    },
  };
}
