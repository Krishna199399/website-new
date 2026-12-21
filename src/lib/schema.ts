import { absoluteUrl, siteConfig } from "../config/site";
import type { ServiceDefinition } from "../data/services";
import type { CaseStudy } from "../data/case-studies";
import type { InsightArticle } from "../data/insights";

export function buildSiteGraphJsonLd() {
  const orgId = `${siteConfig.siteUrl}/#organization`;
  const personId = `${siteConfig.siteUrl}/#person`;
  const websiteId = `${siteConfig.siteUrl}/#website`;
  const logoUrl = absoluteUrl("/brand-logo.png");
  const socialImageUrl = absoluteUrl("/opengraph-image");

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
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
          width: 512,
          height: 512,
        },
        image: socialImageUrl,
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
        url: absoluteUrl("/about/"),
        image: logoUrl,
        ...(hasCustomIdentity
          ? {
              homeLocation: {
                "@type": "Place",
                name: `${siteConfig.city}, ${siteConfig.region}, ${siteConfig.countryCode}`,
              },
            }
          : {}),
        ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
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
    url: absoluteUrl(`/services/${service.slug}/`),
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      url: absoluteUrl("/"),
    },
    areaServed: siteConfig.serviceAreaLabel,
  };
}

export function buildArticleJsonLd(
  article: Pick<InsightArticle, "title" | "summary" | "publishedAt" | "slug"> & {
    updatedAt?: string;
  },
  basePath: "/insights" | "/work"
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    image: absoluteUrl("/opengraph-image"),
    mainEntityOfPage: absoluteUrl(`${basePath}/${article.slug}/`),
    author: {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/#person`,
      name: siteConfig.ownerName,
      url: absoluteUrl("/about/"),
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.brandName,
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand-logo.png"),
        width: 512,
        height: 512,
      },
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
    url: absoluteUrl("/tools/growth-audit/"),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.brandName,
      url: absoluteUrl("/"),
    },
  };
}

export function buildContactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.brandName}`,
    url: absoluteUrl("/contact/"),
    description:
      "Start a conversation via WhatsApp or email for fullstack builds, local/e-commerce SEO, or AI workflow automation.",
    mainEntity: {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.brandName,
      email: siteConfig.contactEmail,
    },
  };
}

/**
 * Generates active ProfilePage Schema.org JSON-LD for the freelancer bio route.
 */
export function buildAboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: "2026-12-17",
    dateModified: "2026-12-22",
    url: absoluteUrl("/about/"),
    mainEntity: {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/#person`,
      name: siteConfig.ownerName,
      alternateName: siteConfig.brandName,
      jobTitle: siteConfig.roleTitle,
      url: absoluteUrl("/about/"),
      image: absoluteUrl("/brand-logo.png"),
      ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
    },
  };
}

/**
 * Generates OfferCatalog structured data for starting service pricing in INR.
 */
export function buildPricingCatalogJsonLd(
  tiers: Array<{
    title: string;
    scopeSummary: string;
    minPriceInr: number;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Pricing & Starting Scopes — ${siteConfig.brandName}`,
    url: absoluteUrl("/pricing/"),
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Starting Service Pricing (INR)",
      itemListElement: tiers.map((tier, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: tier.minPriceInr,
          priceCurrency: "INR",
        },
        itemOffered: {
          "@type": "Service",
          name: tier.title,
          description: tier.scopeSummary,
          provider: {
            "@type": "ProfessionalService",
            "@id": `${siteConfig.siteUrl}/#organization`,
            name: siteConfig.brandName,
          },
        },
      })),
    },
  };
}
