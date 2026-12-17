import type { ClientSegment } from "../lib/contact";

export interface SolutionVertical {
  index: string;
  slug: "local-businesses" | "digital-agencies" | "ecommerce-brands";
  segment: ClientSegment;
  audienceTitle: string;
  headline: string;
  summary: string;
  metaDescription: string;
  painPoints: string[];
  systemBlueprint: Array<{
    layer: string;
    whatItDoes: string;
  }>;
  idealStartingPackage: string;
  ctaLabel: string;
}

export const solutions: SolutionVertical[] = [
  {
    index: "01",
    slug: "local-businesses",
    segment: "local",
    audienceTitle: "For Belagavi & Local Businesses",
    headline: "Turn local Google searches in Belagavi into booked WhatsApp inquiries",
    summary:
      "Built for clinics, showrooms, coaching centers, real estate teams, and local firms across Belagavi and Karnataka that want steady calls and WhatsApp messages from customers nearby.",
    metaDescription:
      "Websites, Belagavi local SEO, Google Business Profile alignment, and automated WhatsApp lead follow-up built for local businesses in Karnataka.",
    painPoints: [
      "Your website looks outdated or loads slowly on mobile data",
      "Competitors appear in the Google Map Pack while your business stays buried",
      "Inquiries wait hours for a callback and go to the next business on Google",
    ],
    systemBlueprint: [
      {
        layer: "Dedicated local pages",
        whatItDoes:
          "Individual pages per core service tailored to your city, written with clear pricing cues and real service areas.",
      },
      {
        layer: "LocalBusiness & GBP sync",
        whatItDoes:
          "Consistent Name, Address, Phone, schema markup, and Google Business Profile link structure.",
      },
      {
        layer: "Instant WhatsApp qualification",
        whatItDoes:
          "Pre-filled WhatsApp buttons and automated first replies that capture location, service needed, and preferred timing.",
      },
    ],
    idealStartingPackage:
      "High-converting service website + Local SEO setup + WhatsApp inquiry workflow",
    ctaLabel: "Plan a local lead system",
  },
  {
    index: "02",
    slug: "digital-agencies",
    segment: "agency",
    audienceTitle: "For Digital Agencies",
    headline: "A technical fullstack, SEO, and automation partner behind your team",
    summary:
      "White-label or embedded engineering for marketing and creative agencies that sell strategy and retainers but lack fast fullstack, technical SEO, or AI workflow capacity.",
    metaDescription:
      "Reliable Next.js engineering, technical SEO fixes, schema implementation, and AI workflow automation for digital agencies.",
    painPoints: [
      "Client sites built on bloated page builders fail Core Web Vitals and stall SEO campaigns",
      "Engineering bottlenecks delay campaign landing pages, micro-tools, and tracking",
      "Account managers spend hours weekly compiling reports and routing client leads manually",
    ],
    systemBlueprint: [
      {
        layer: "Clean client builds",
        whatItDoes:
          "Production Next.js sites, custom calculators, and landing page templates delivered on deadline with clean Git commits.",
      },
      {
        layer: "Technical SEO execution",
        whatItDoes:
          "Schema markup, Core Web Vitals optimization, redirect maps, and crawl cleanup across client properties.",
      },
      {
        layer: "Agency ops automation",
        whatItDoes:
          "Automated client reporting summaries, CRM syncs, and multi-channel lead alerts so account teams scale margin.",
      },
    ],
    idealStartingPackage:
      "Project sprint or monthly technical retainer for builds, SEO engineering, and workflows",
    ctaLabel: "Discuss agency partnership",
  },
  {
    index: "03",
    slug: "ecommerce-brands",
    segment: "ecommerce",
    audienceTitle: "For E-Commerce Brands",
    headline: "Faster storefronts, buyer-intent search traffic, and WhatsApp retention",
    summary:
      "Engineering and organic growth for online stores that want higher organic product discovery, faster mobile checkouts, and automated post-click follow-ups.",
    metaDescription:
      "E-commerce performance optimization, Product/Collection SEO, and WhatsApp/email automation for online stores.",
    painPoints: [
      "Rising ad costs force reliance on paid traffic while collection pages get zero organic clicks",
      "Slow mobile product pages drop conversion rates before shoppers hit checkout",
      "Abandoned carts and repetitive pre-sale WhatsApp questions go unanswered after hours",
    ],
    systemBlueprint: [
      {
        layer: "Collection & speed engineering",
        whatItDoes:
          "Lean product/category templates, image optimization, and custom storefront tools or configurators.",
      },
      {
        layer: "Product & category SEO",
        whatItDoes:
          "Server-rendered Product/Offer schema, faceted URL cleanup, and buyer comparison guides that capture high-intent traffic.",
      },
      {
        layer: "WhatsApp & email revenue flows",
        whatItDoes:
          "Automated pre-sale product answers, back-in-stock alerts, and helpful cart follow-up sequences.",
      },
    ],
    idealStartingPackage:
      "Storefront speed & schema overhaul + WhatsApp & email automation workflows",
    ctaLabel: "Improve my store conversion",
  },
];

export function getSolutionBySlug(slug: string): SolutionVertical | undefined {
  return solutions.find((solution) => solution.slug === slug);
}
