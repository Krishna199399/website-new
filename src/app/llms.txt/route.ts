import { absoluteUrl, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { caseStudies } from "@/data/case-studies";
import { insights } from "@/data/insights";

/**
 * Generates an optional Mintlify-style Markdown site index for non-Google AI agents
 * and developer coding tools. Note: Google Search ignores llms.txt.
 */
export function buildLlmsTxtContent(): string {
  const lines: string[] = [
    `# ${siteConfig.brandName}`,
    "",
    `> ${siteConfig.brandTagline}`,
    "",
    `Solo freelance practice operated directly by ${siteConfig.ownerName} in ${siteConfig.city}, ${siteConfig.region}, India. Specializes in Next.js/TypeScript web applications, local & technical e-commerce SEO, and guarded WhatsApp & email workflow automation.`,
    "",
    "## Core Pages",
    `- [Home](${absoluteUrl("/")}): Fullstack engineering, SEO architecture, and WhatsApp AI automation overview`,
    `- [About ${siteConfig.ownerName}](${absoluteUrl("/about/")}): Freelancer background, engineering standards, NDA policy, and contact details`,
    `- [Belagavi Web Development & Local SEO](${absoluteUrl("/web-developer-seo-belagavi/")}): Dedicated local service hub for Belagavi and Karnataka businesses`,
    `- [Pricing & Starting Scopes](${absoluteUrl("/pricing/")}): Starting prices from ₹12,000 (local website + SEO), ₹15,000 (WhatsApp automation), ₹15,000 (AI chatbot / automation), ₹35,000 (custom web apps), and ₹45,000 (e-commerce); hosting, domain & third-party APIs billed separately`,
    `- [60-Second Growth Audit Tool](${absoluteUrl("/tools/growth-audit/")}): Interactive readiness scorecard across web foundation, search visibility, and automation`,
    `- [FAQ](${absoluteUrl("/faq/")}): Direct answers on timelines, ownership, technical SEO, and NDA safety`,
    `- [Contact](${absoluteUrl("/contact/")}): Direct WhatsApp (${siteConfig.phoneDisplay}) and email (${siteConfig.contactEmail}) intake`,
    `- [RSS Feed](${absoluteUrl("/rss.xml")}): RSS 2.0 updates for guides and anonymized case study blueprints`,
    "",
    "## Services",
    ...services.map(
      (s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}/`)}): ${s.summary}`
    ),
    "",
    "## Solutions",
    ...solutions.map(
      (v) =>
        `- [${v.audienceTitle}](${absoluteUrl(`/solutions/${v.slug}/`)}): ${v.summary}`
    ),
    "",
    "## Anonymized Case Studies (NDA-Safe)",
    ...caseStudies.map(
      (c) => `- [${c.title}](${absoluteUrl(`/work/${c.slug}/`)}): ${c.summary}`
    ),
    "",
    "## Engineering & SEO Guides",
    ...insights.map(
      (a) => `- [${a.title}](${absoluteUrl(`/insights/${a.slug}/`)}): ${a.summary}`
    ),
    "",
    "## Contact & Entity Signals",
    `- Owner: ${siteConfig.ownerName}`,
    `- Location: ${siteConfig.city}, ${siteConfig.region}, ${siteConfig.countryCode}`,
    `- Phone / WhatsApp: ${siteConfig.phoneDisplay} (https://wa.me/${siteConfig.whatsappNumber})`,
    `- Email: ${siteConfig.contactEmail}`,
    ...siteConfig.sameAs.map((url) => `- Profile: ${url}`),
  ];

  return `${lines.join("\n")}\n`;
}

export async function GET() {
  return new Response(buildLlmsTxtContent(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
