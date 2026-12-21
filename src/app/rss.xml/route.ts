import { absoluteUrl, siteConfig } from "@/config/site";
import { insights } from "@/data/insights";
import { caseStudies } from "@/data/case-studies";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/**
 * Generates an RSS 2.0 feed across published engineering guides and anonymized case studies.
 */
export function buildRssXml(): string {
  const feedItems = [
    ...insights.map((article) => ({
      title: article.title,
      link: absoluteUrl(`/insights/${article.slug}/`),
      description: article.directAnswer,
      category: article.category,
      date: new Date(article.updatedAt ?? article.publishedAt).toUTCString(),
    })),
    ...caseStudies.map((study) => ({
      title: study.title,
      link: absoluteUrl(`/work/${study.slug}/`),
      description: study.directAnswer,
      category: study.segmentLabel,
      date: new Date(study.publishedAt).toUTCString(),
    })),
  ];

  const itemsXml = feedItems
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <category>${escapeXml(item.category)}</category>
      <pubDate>${item.date}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.brandName)} — Engineering, SEO &amp; AI Guides</title>
    <link>${escapeXml(absoluteUrl("/"))}</link>
    <description>${escapeXml(siteConfig.brandTagline)}</description>
    <language>en-IN</language>
    <atom:link href="${escapeXml(absoluteUrl("/rss.xml"))}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

export async function GET() {
  return new Response(buildRssXml(), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
