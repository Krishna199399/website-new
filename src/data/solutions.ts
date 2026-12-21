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
  directAnswer: string;
  systemBlueprint: Array<{
    layer: string;
    whatItDoes: string;
  }>;
  idealStartingPackage: string;
  ctaLabel: string;
  faq: Array<{ q: string; a: string }>;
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
    directAnswer:
      "A Belagavi local business generates consistent organic calls and WhatsApp bookings when its Google Business Profile, dedicated service pages, LocalBusiness JSON-LD schema, and instant WhatsApp reply flows operate together as a single fast mobile website.",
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
    faq: [
      {
        q: "How fast can a local Belagavi business start receiving inquiries after launching?",
        a: "Your WhatsApp and call flows convert referral and Google Business Profile visitors from day one, while new local service pages typically gain search impressions within weeks and stronger Map Pack positioning over 3 to 6 months.",
      },
      {
        q: "Do I need technical skills to handle the WhatsApp and email notifications?",
        a: "No. Incoming leads arrive directly on your existing WhatsApp (+91) or email inbox pre-formatted with the customer's service need, business details, and urgency.",
      },
    ],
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
    directAnswer:
      "Digital agencies partner directly with Krishna Freelance under strict NDA to deliver fast Next.js builds, technical SEO migrations, Schema.org fixes, and client lead/reporting automations without hiring full-time engineering overhead.",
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
    faq: [
      {
        q: "How do you protect our agency and end-client confidentiality?",
        a: "All agency engineering stays under NDA—your agency brand owns the client relationship, repositories stay clean inside your workspace, and client names or URLs are never published publicly.",
      },
      {
        q: "Can you step in only for technical SEO audits, Core Web Vitals fixes, or custom features?",
        a: "Yes. You can engage per sprint for full builds, CWV remediation, redirect/schema migrations, interactive calculators, or webhook reporting automations.",
      },
    ],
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
    directAnswer:
      "E-commerce brands reduce paid-ad dependency by pairing lean product and collection templates with server-rendered Product/Offer JSON-LD, fast Razorpay/mobile checkouts, and automated WhatsApp order confirmations and cart recovery.",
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
    faq: [
      {
        q: "Can you integrate Indian payment gateways and automated WhatsApp updates cleanly?",
        a: "Yes. Production builds include Razorpay webhook verification, Indian pincode validation, transactional WhatsApp order alerts, and rate-limited abandoned-cart recovery.",
      },
      {
        q: "How do product and category pages rank better in Google Search and AI answers?",
        a: "By keeping product descriptions and Offer schema in server-rendered HTML, cleaning duplicate filter URLs, and pairing collections with helpful buyer comparison guides.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionVertical | undefined {
  return solutions.find((solution) => solution.slug === slug);
}
