import type { ClientSegment } from "../lib/contact";

export interface PricingTier {
  index: string;
  id: string;
  title: string;
  startingPriceDisplay: string;
  minPriceInr: number;
  typicalTimeline: string;
  bestFor: string;
  scopeSummary: string;
  included: string[];
  recommendedSegment: ClientSegment;
}

export const PRICING_DISCLAIMER =
  "All listed amounts are starting prices. Final quotations depend on page count, custom workflows, and integrations. Hosting, domain registration, third-party APIs (Meta WhatsApp Cloud, OpenAI/Gemini, Razorpay/SMS), and recurring SaaS subscriptions are billed separately at actual cost.";

export const pricingTiers: PricingTier[] = [
  {
    index: "01",
    id: "local-website-seo",
    title: "Local business website + SEO",
    startingPriceDisplay: "₹12,000",
    minPriceInr: 12000,
    typicalTimeline: "1 – 2 weeks",
    bestFor: "Clinics, coaching centers, showrooms, real estate & local firms",
    scopeSummary:
      "Mobile-first Next.js business website engineered for Belagavi & regional Google Search visibility with direct WhatsApp inquiry buttons.",
    included: [
      "Custom responsive pages mapped to local service + city keywords",
      "Technical SEO foundation: canonicals, sitemap.xml, robots.txt & LocalBusiness JSON-LD",
      "Google Business Profile alignment & NAP consistency setup",
      "Pre-filled WhatsApp click-to-chat + validated contact email intake",
    ],
    recommendedSegment: "local",
  },
  {
    index: "02",
    id: "custom-web-app",
    title: "Custom web application",
    startingPriceDisplay: "₹35,000",
    minPriceInr: 35000,
    typicalTimeline: "3 – 5 weeks",
    bestFor: "Portals, booking engines, B2B dashboards & interactive client tools",
    scopeSummary:
      "Fullstack Next.js and TypeScript web application with authentication, database workflows, clean APIs, and production SEO architecture.",
    included: [
      "Custom PostgreSQL / Supabase schema, role-based portals & dashboards",
      "Interactive estimators, booking calendars, or admin workflows",
      "Clean REST/webhook APIs with validation and spam/rate protection",
      "Full Git source ownership and deployment setup on your hosting",
    ],
    recommendedSegment: "agency",
  },
  {
    index: "03",
    id: "ecommerce-development",
    title: "E-commerce development",
    startingPriceDisplay: "₹45,000",
    minPriceInr: 45000,
    typicalTimeline: "3 – 6 weeks",
    bestFor: "D2C & catalog brands selling physical or digital products across India",
    scopeSummary:
      "Fast Next.js storefront built with Razorpay payments, Product/Offer SEO schema, Indian pincode checks, and WhatsApp order automation hooks.",
    included: [
      "Product & collection pages structured for commercial organic search",
      "Razorpay checkout + webhook verification and order dispatch views",
      "Server-rendered Product, Offer (INR) & Breadcrumb Schema.org markup",
      "Core Web Vitals optimization for fast mobile product browsing",
    ],
    recommendedSegment: "ecommerce",
  },
  {
    index: "04",
    id: "whatsapp-automation",
    title: "WhatsApp automation",
    startingPriceDisplay: "₹15,000",
    minPriceInr: 15000,
    typicalTimeline: "1 – 2 weeks",
    bestFor: "Businesses losing leads to slow callbacks or manual spreadsheet tracking",
    scopeSummary:
      "Reliable WhatsApp inquiry intake, instant confirmation messages, CRM/Google Sheets syncing, and rate-limited follow-up sequences.",
    included: [
      "Website form or ad trigger connected to instant WhatsApp alerts",
      "Structured qualification collecting customer need, city & budget",
      "Meta WhatsApp Cloud API / webhook integration with failure monitoring",
      "Abandoned-cart or missed-inquiry nudge flows with cooldown guards",
    ],
    recommendedSegment: "local",
  },
  {
    index: "05",
    id: "ai-chatbot-automation",
    title: "AI chatbot / AI automation",
    startingPriceDisplay: "₹15,000",
    minPriceInr: 15000,
    typicalTimeline: "2 – 3 weeks",
    bestFor: "Teams automating pre-sale answers, lead triage & daily ops reporting",
    scopeSummary:
      "Guardrailed AI workflow automation grounded in your approved catalog and service documentation, paired with clean human handoff.",
    included: [
      "AI assistant bounded strictly to your verified prices, FAQs & policies",
      "Automated lead summarization sent to WhatsApp, email, or CRM",
      "Deterministic validation preventing off-policy AI replies",
      "Usage-controlled LLM routing using your own API keys",
    ],
    recommendedSegment: "ecommerce",
  },
];

export const comparisonRows: Array<{
  factor: string;
  freelancerDirect: string;
  agencyRetainer: string;
  diyTemplate: string;
}> = [
  {
    factor: "Who executes the work",
    freelancerDirect: "Senior fullstack + SEO + automation engineer directly",
    agencyRetainer: "Account manager -> mixed junior/contractor handoffs",
    diyTemplate: "DIY setup or generic drag-and-drop themes",
  },
  {
    factor: "Technical SEO & speed",
    freelancerDirect: "SSR Next.js, valid JSON-LD, clean URLs baked in",
    agencyRetainer: "Often layered later as an extra SEO retainer",
    diyTemplate: "Heavy plugin scripts, duplicate URLs, generic titles",
  },
  {
    factor: "Pricing structure",
    freelancerDirect: "Transparent starting tiers (from ₹12,000); zero agency markup",
    agencyRetainer: "High agency overhead + mandatory monthly retainers",
    diyTemplate: "Low upfront cost, recurring app/plugin subscriptions",
  },
  {
    factor: "Lead capture speed",
    freelancerDirect: "Instant WhatsApp brief + automated triage workflows",
    agencyRetainer: "Basic contact form emailing a shared inbox",
    diyTemplate: "Manual follow-up; dropped off-hours inquiries",
  },
];

export const pricingFaqs: Array<{ q: string; a: string }> = [
  {
    q: "Are the listed ₹12,000 – ₹45,000 figures fixed prices or starting estimates?",
    a: "They are transparent starting prices for well-defined starter scopes—for example ₹12,000 for a local business website + SEO setup, ₹15,000 for WhatsApp automation or AI chatbot/automation, ₹35,000 for custom web apps, and ₹45,000 for e-commerce development. Final quotes depend on exact page count, custom logic, and integrations.",
  },
  {
    q: "Are domain, hosting, and API costs included in the development fee?",
    a: "No—hosting, domain registration (.tech/.in/.com), third-party APIs (Meta WhatsApp Cloud, OpenAI/Gemini usage, payment/SMS gateways), and any third-party SaaS subscriptions remain separate and stay billed directly under your own accounts so you keep full ownership with zero markup.",
  },
  {
    q: "Do agencies also book sprints or white-label retainers?",
    a: "Yes. Digital agencies can book single build/audit sprints or ongoing monthly technical partnerships under NDA. Message on WhatsApp (+91 81058 29199) or email to share project specs.",
  },
];
