import { describe, expect, it } from "vitest";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatLeadSummary,
  sanitizePhoneDigits,
  validateLeadPayload,
} from "./contact";
import { evaluateGrowthAudit } from "./audit";
import { validateConversionEvent } from "./analytics";
import { buildPageMetadata } from "./metadata";
import {
  DEFAULT_INDEXNOW_KEY,
  buildIndexNowPayload,
} from "./indexnow";
import {
  buildAboutPageJsonLd,
  buildBreadcrumbJsonLd,
  buildContactPageJsonLd,
  buildPricingCatalogJsonLd,
  buildSiteGraphJsonLd,
  buildToolJsonLd,
} from "./schema";
import {
  absoluteUrl,
  isRouteActive,
  siteConfig,
  withTrailingSlash,
} from "../config/site";
import { caseStudies } from "../data/case-studies";
import { faqs, featuredFaqs } from "../data/faq";
import { insights } from "../data/insights";
import { pricingFaqs, pricingTiers } from "../data/pricing";
import { services } from "../data/services";
import { solutions } from "../data/solutions";

describe("contact helpers", () => {
  it("sanitizes phone numbers safely and drops short values", () => {
    expect(sanitizePhoneDigits("+91 98765-43210")).toBe("919876543210");
    expect(sanitizePhoneDigits("12345")).toBe("");
    expect(sanitizePhoneDigits(undefined)).toBe("");
  });

  it("builds WhatsApp links with or without a configured phone number", () => {
    const withPhone = buildWhatsAppUrl("+91 98765 43210", "Hello world");
    expect(withPhone).toBe("https://wa.me/919876543210?text=Hello%20world");

    const withoutPhone = buildWhatsAppUrl("", "Hello world");
    expect(withoutPhone).toBe("https://wa.me/?text=Hello%20world");
  });

  it("builds mailto links with encoded subject and body", () => {
    const url = buildMailtoUrl("owner@example.com", "Audit Brief", "Line 1\nLine 2");
    expect(url).toContain("mailto:owner@example.com?");
    expect(url).toContain("subject=Audit%20Brief");
    expect(url).toContain("body=Line%201%0ALine%202");
  });

  it("validates lead payloads and rejects malformed inputs", () => {
    const invalid = validateLeadPayload({
      name: "A",
      email: "bad-email",
      businessType: "invalid",
      companyOrCity: "",
      serviceInterest: "seo",
      message: "short",
    });
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) {
      expect(invalid.errors.name).toBeDefined();
      expect(invalid.errors.email).toBeDefined();
      expect(invalid.errors.businessType).toBeDefined();
      expect(invalid.errors.companyOrCity).toBeDefined();
      expect(invalid.errors.message).toBeDefined();
    }

    const valid = validateLeadPayload({
      name: "Priya Nair",
      email: "priya@clinic.in",
      phone: "+91 9876543210",
      businessType: "local",
      companyOrCity: "Nair Dental, Kochi",
      websiteUrl: "nairdental.in",
      serviceInterest: "combined",
      message: "Need a faster website, local SEO setup, and WhatsApp intake.",
    });
    expect(valid.ok).toBe(true);
    if (valid.ok) {
      expect(valid.data.websiteUrl).toBe("https://nairdental.in/");
      const summary = formatLeadSummary(valid.data);
      expect(summary).toContain("Priya Nair");
      expect(summary).toContain("Local Business");
    }
  });
});

describe("growth audit scoring", () => {
  it("scores weak setups lower and prioritizes the weakest pillar first", () => {
    const weak = evaluateGrowthAudit({
      segment: "local",
      websiteUrl: "",
      pageLoadFeeling: "none",
      googleVisibility: "invisible",
      leadResponseTime: "manual",
      monthlyInquiries: 5,
      manualHoursPerWeek: 20,
    });

    expect(weak.overallScore).toBeLessThan(45);
    expect(weak.bandLabel).toBe("Needs foundation");
    expect(weak.estimatedHoursReclaimedPerMonth).toBe(48);
    expect(weak.topPriorities).toHaveLength(3);
    expect(weak.whatsappBrief).toContain("Local Business");
  });

  it("scores fast, visible, automated setups higher", () => {
    const strong = evaluateGrowthAudit({
      segment: "ecommerce",
      websiteUrl: "https://store.example.com",
      pageLoadFeeling: "fast",
      googleVisibility: "page1",
      leadResponseTime: "under5m",
      monthlyInquiries: 60,
      manualHoursPerWeek: 2,
    });

    expect(strong.overallScore).toBeGreaterThanOrEqual(80);
    expect(strong.bandLabel).toBe("Ready to scale");
    expect(strong.pillars.aiAutomation).toBeGreaterThan(80);
  });
});

describe("schema JSON-LD builders", () => {
  it("generates valid non-deprecated schema graphs", () => {
    const graph = buildSiteGraphJsonLd();
    expect(graph["@context"]).toBe("https://schema.org");
    expect(graph["@graph"]).toHaveLength(3);

    const serialized = JSON.stringify(graph);
    expect(serialized).not.toContain("HowTo");
    expect(serialized).not.toContain("FAQPage");
    expect(serialized).toContain("Krishna Freelance");
    expect(serialized).toContain("https://krishnafreelance.tech");
    expect(serialized).toContain("Belagavi");
    expect(serialized).toContain("Karnataka");
    expect(serialized).toContain("+918105829199");
    expect(serialized).toContain("krishnavhosmani1911@gmail.com");
    expect(serialized).toContain("https://krishnafreelance.tech/brand-logo.png");
    expect(serialized).toContain("https://github.com/Krishna199399");

    const aboutProfile = buildAboutPageJsonLd();
    expect(aboutProfile["@type"]).toBe("ProfilePage");
    expect(aboutProfile.url).toBe("https://krishnafreelance.tech/about/");
    expect(aboutProfile.mainEntity.sameAs).toContain("https://github.com/Krishna199399");

    const breadcrumb = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services/" },
    ]);
    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
    expect(breadcrumb.itemListElement).toHaveLength(2);
    expect(breadcrumb.itemListElement[0].item).toBe("https://krishnafreelance.tech/");
    expect(breadcrumb.itemListElement[1].item).toBe("https://krishnafreelance.tech/services/");

    const tool = buildToolJsonLd();
    expect(tool["@type"]).toBe("SoftwareApplication");
    expect(tool.offers.price).toBe("0");
    expect(tool.url).toBe("https://krishnafreelance.tech/tools/growth-audit/");

    const contact = buildContactPageJsonLd();
    expect(contact.url).toBe("https://krishnafreelance.tech/contact/");
  });
});

describe("trailing-slash URL normalization", () => {
  it("normalizes internal routes, absolute URLs, and active navigation matches", () => {
    expect(withTrailingSlash("/")).toBe("/");
    expect(withTrailingSlash("/services")).toBe("/services/");
    expect(withTrailingSlash("/services/")).toBe("/services/");
    expect(withTrailingSlash("/brand-logo.png")).toBe("/brand-logo.png");
    expect(withTrailingSlash("/sitemap.xml")).toBe("/sitemap.xml");
    expect(withTrailingSlash("/contact?segment=local#form")).toBe(
      "/contact/?segment=local#form"
    );

    expect(absoluteUrl("/")).toBe("https://krishnafreelance.tech/");
    expect(absoluteUrl("/services/fullstack-apps")).toBe(
      "https://krishnafreelance.tech/services/fullstack-apps/"
    );
    expect(absoluteUrl("/brand-logo.png")).toBe(
      "https://krishnafreelance.tech/brand-logo.png"
    );

    for (const item of siteConfig.nav) {
      expect(item.href.endsWith("/")).toBe(true);
    }

    expect(isRouteActive("/", "/")).toBe(true);
    expect(isRouteActive("/", "/services/")).toBe(false);
    expect(isRouteActive("/services/", "/services/")).toBe(true);
    expect(isRouteActive("/services/fullstack-apps/", "/services/")).toBe(true);
    expect(isRouteActive("/services/fullstack-apps", "/services/")).toBe(true);
  });
});

describe("NDA-safe case studies", () => {
  it("keeps confidential builds anonymized without client names or URLs", () => {
    const serialized = JSON.stringify(caseStudies).toLowerCase();
    expect(serialized).not.toContain("belesu");
    expect(serialized).not.toContain("belasu");
    expect(serialized).not.toContain("9606636804");
    expect(serialized).not.toContain("kannada@");
    expect(serialized).not.toContain("ekora");
    expect(serialized).not.toContain("warnamayii");
    expect(serialized).not.toContain("prestige-web");
    expect(serialized).not.toContain("pre-five-delta");

    expect(caseStudies).toHaveLength(4);
    for (const study of caseStudies) {
      expect(study.isTemplate).toBe(false);
      expect(study.isConfidential).toBe(true);
    }
  });
});

describe("SEO & GEO FAQ dataset", () => {
  it("contains unique IDs, self-contained answers, and valid internal links", () => {
    expect(faqs.length).toBeGreaterThanOrEqual(8);
    expect(featuredFaqs.length).toBe(6);

    const ids = new Set(faqs.map((item) => item.id));
    expect(ids.size).toBe(faqs.length);

    for (const item of faqs) {
      expect(item.question.endsWith("?")).toBe(true);
      expect(item.answer.split(/\s+/).length).toBeGreaterThanOrEqual(25);
      expect(item.relatedPath.startsWith("/")).toBe(true);
      expect(item.relatedPath.endsWith("/")).toBe(true);
    }
  });

  it("keeps insights, solutions, and pricing free of placeholders and full of direct answers", () => {
    const serializedInsights = JSON.stringify(insights);
    expect(serializedInsights).not.toContain("[city]");
    expect(insights.length).toBeGreaterThanOrEqual(5);
    for (const article of insights) {
      expect(article.directAnswer.split(/\s+/).length).toBeGreaterThanOrEqual(25);
    }

    for (const sol of solutions) {
      expect(sol.directAnswer.split(/\s+/).length).toBeGreaterThanOrEqual(20);
      expect(sol.faq.length).toBeGreaterThanOrEqual(2);
    }

    for (const service of services) {
      expect(service.directAnswer.split(/\s+/).length).toBeGreaterThanOrEqual(25);
    }

    for (const study of caseStudies) {
      expect(study.directAnswer.split(/\s+/).length).toBeGreaterThanOrEqual(25);
    }

    expect(pricingTiers).toHaveLength(5);
    expect(pricingTiers.map((t) => t.minPriceInr)).toEqual([
      12000, 35000, 45000, 15000, 15000,
    ]);
    const pricingSchema = buildPricingCatalogJsonLd(pricingTiers);
    expect(pricingSchema.mainEntity["@type"]).toBe("OfferCatalog");
    expect(pricingSchema.mainEntity.itemListElement).toHaveLength(5);
    expect(pricingFaqs.length).toBeGreaterThanOrEqual(3);
  });
});

describe("IndexNow & conversion telemetry helpers", () => {
  it("builds valid host-scoped IndexNow payloads with deduplicated URLs", () => {
    const payload = buildIndexNowPayload([
      "https://krishnafreelance.tech/",
      "https://krishnafreelance.tech/",
      "https://krishnafreelance.tech/services/",
      "https://evil-domain.example/phish/",
    ]);
    expect(payload.host).toBe("krishnafreelance.tech");
    expect(payload.key).toBe(DEFAULT_INDEXNOW_KEY);
    expect(payload.keyLocation).toBe(
      `https://krishnafreelance.tech/${DEFAULT_INDEXNOW_KEY}.txt`
    );
    expect(payload.urlList).toEqual([
      "https://krishnafreelance.tech/",
      "https://krishnafreelance.tech/services/",
    ]);
  });

  it("validates conversion telemetry events and blocks unsupported event names", () => {
    expect(
      validateConversionEvent({ event: "unsupported_event", path: "/" }).ok
    ).toBe(false);

    const ok = validateConversionEvent({
      event: "whatsapp_click",
      path: "pricing/",
      label: "  Enquire   on WhatsApp ",
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.data.path).toBe("/pricing/");
      expect(ok.data.label).toBe("Enquire on WhatsApp");
    }
  });
});

describe("page metadata builder", () => {
  it("generates exact per-route canonical, OpenGraph, and Twitter metadata", () => {
    const webMeta = buildPageMetadata({
      title: "Pricing",
      description: "Transparent pricing starting ₹12,000.",
      path: "/pricing",
    });
    expect(webMeta.alternates?.canonical).toBe("/pricing/");
    expect(webMeta.openGraph?.url).toBe("https://krishnafreelance.tech/pricing/");
    expect(webMeta.openGraph?.title).toBe("Pricing | Krishna Freelance");
    expect(webMeta.twitter?.title).toBe("Pricing | Krishna Freelance");

    const articleMeta = buildPageMetadata({
      title: "Cart Recovery Guide",
      description: "Architecture notes.",
      path: "/insights/cart-recovery/",
      type: "article",
      publishedTime: "2026-12-22",
      modifiedTime: "2026-12-22",
    });
    expect(articleMeta.alternates?.canonical).toBe("/insights/cart-recovery/");
    expect(articleMeta.openGraph).toMatchObject({
      type: "article",
      url: "https://krishnafreelance.tech/insights/cart-recovery/",
      publishedTime: "2026-12-22",
    });
  });
});
