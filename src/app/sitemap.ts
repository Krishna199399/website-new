import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { absoluteUrl } from "@/config/site";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { caseStudies } from "@/data/case-studies";
import { insights } from "@/data/insights";

const LAST_UPDATED = new Date("2026-12-17T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/about/"), lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/web-developer-seo-belagavi/"), lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/pricing/"), lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: absoluteUrl("/services/"), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/solutions/"), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/work/"), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/tools/growth-audit/"), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.85 },
    { url: absoluteUrl("/insights/"), lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/faq/"), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact/"), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((item) => ({
    url: absoluteUrl(`/services/${item.slug}/`),
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const solutionRoutes: MetadataRoute.Sitemap = solutions.map((item) => ({
    url: absoluteUrl(`/solutions/${item.slug}/`),
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const workRoutes: MetadataRoute.Sitemap = caseStudies.map((item) => ({
    url: absoluteUrl(`/work/${item.slug}/`),
    lastModified: new Date(item.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insights.map((item) => ({
    url: absoluteUrl(`/insights/${item.slug}/`),
    lastModified: new Date(item.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...solutionRoutes,
    ...workRoutes,
    ...insightRoutes,
  ];
}
