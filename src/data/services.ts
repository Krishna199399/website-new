export interface ServiceDefinition {
  index: string;
  slug: "fullstack-apps" | "local-technical-seo" | "ai-automation";
  categoryLabel: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  directAnswer: string;
  metaDescription: string;
  idealFor: string[];
  deliverables: string[];
  processSteps: Array<{ step: string; detail: string }>;
  stack: string[];
  faq: Array<{ q: string; a: string }>;
}

export const services: ServiceDefinition[] = [
  {
    index: "01",
    slug: "fullstack-apps",
    categoryLabel: "Web & Application Engineering",
    title: "Fullstack Web & Custom Application Development",
    shortTitle: "Fullstack web & apps",
    headline: "Fast websites and custom web applications built for real revenue",
    summary:
      "Server-rendered marketing sites, booking flows, client portals, and custom Next.js storefronts engineered with clean semantic HTML and sub-second page transitions.",
    directAnswer:
      "Krishna Freelance builds server-rendered Next.js and TypeScript websites, portals, and e-commerce storefronts starting from ₹12,000 for local business sites and ₹35,000 for custom web applications—with direct WhatsApp intake, Core Web Vitals optimization, and 100% Git and domain ownership.",
    metaDescription:
      "Custom Next.js websites, booking systems, portals, and e-commerce storefronts built with technical SEO and Core Web Vitals baked in from day one.",
    idealFor: [
      "Local service businesses replacing slow brochure templates with direct booking and WhatsApp intake",
      "Digital agencies needing a reliable technical partner for custom Next.js builds",
      "E-commerce brands launching faster headless storefronts, calculators, or custom order workflows",
    ],
    deliverables: [
      "Responsive Next.js + TypeScript web application with semantic HTML and accessible controls",
      "Direct WhatsApp click-to-chat, validated email lead routing, and webhook integrations",
      "Core Web Vitals optimization (LCP, CLS, INP) and clean server-side rendering",
      "Modular codebase with documentation so your team owns everything without lock-in",
    ],
    processSteps: [
      {
        step: "Scope & architecture",
        detail:
          "Map your core conversion path, URL structure, and data integrations before writing UI code.",
      },
      {
        step: "Build & technical SEO wiring",
        detail:
          "Develop reusable components, dynamic metadata, JSON-LD schema, and WhatsApp/email endpoints.",
      },
      {
        step: "Verification & launch",
        detail:
          "Verify mobile rendering, form validation, metadata output, and Search Console readiness.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "REST / Webhooks"],
    faq: [
      {
        q: "Do I keep full ownership of the code and domain?",
        a: "Yes. Everything is built in clean TypeScript inside your Git repository and deployed to your own hosting account.",
      },
      {
        q: "Can you rebuild an existing slow WordPress or Shopify theme without losing Google rankings?",
        a: "Yes. Every migration starts with a complete URL inventory and 301 redirect map so existing indexed pages retain equity.",
      },
    ],
  },
  {
    index: "02",
    slug: "local-technical-seo",
    categoryLabel: "Search & GEO Visibility",
    title: "Local, Technical & E-Commerce SEO",
    shortTitle: "Local & e-commerce SEO",
    headline: "Rank for buyer-intent searches in your city and product categories",
    summary:
      "Structured site architecture, dedicated service and category pages, LocalBusiness and Product JSON-LD, and clear answer-first copy that performs in Google Search and AI answer engines.",
    directAnswer:
      "Local and technical SEO works by aligning fast Next.js landing pages, clean URL hierarchies, Google Business Profile NAP signals, and valid Schema.org JSON-LD around specific buyer searches—targeting Belagavi city services, agency builds, and e-commerce categories instead of broad single-word buzzwords.",
    metaDescription:
      "Local SEO, technical Next.js SEO audits, e-commerce schema markup, and buyer-intent content architecture built to capture inbound leads.",
    idealFor: [
      "Local businesses wanting calls and WhatsApp inquiries from city and neighborhood searches",
      "Agencies that want technical SEO, Core Web Vitals, and schema handled cleanly across client sites",
      "E-commerce stores losing organic sales to unindexed collections, duplicate filters, or missing Product schema",
    ],
    deliverables: [
      "Keyword and search-intent map targeting winnable local, niche, and commercial queries",
      "Dedicated service, vertical, or collection landing pages built for conversion",
      "Server-rendered JSON-LD schema (LocalBusiness, Service, Product, Article, BreadcrumbList)",
      "Google Business Profile alignment, NAP consistency, XML sitemap, and Search Console tracking",
    ],
    processSteps: [
      {
        step: "Crawl & gap audit",
        detail:
          "Identify indexation blockers, thin pages, duplicate URLs, and missing commercial keywords.",
      },
      {
        step: "Architecture & schema implementation",
        detail:
          "Ship clean URLs, internal linking hubs, accurate structured data, and concise answer-first copy.",
      },
      {
        step: "Search Console iteration",
        detail:
          "Monitor real impression data and refine pages sitting in positions 5 through 20 to lift clicks and leads.",
      },
    ],
    stack: [
      "Google Search Console",
      "Schema.org JSON-LD",
      "Core Web Vitals",
      "Google Business Profile",
      "Technical Crawling",
    ],
    faq: [
      {
        q: "How long does SEO take to produce inbound leads on a newer website?",
        a: "Local and low-competition service pages often begin showing impressions within weeks, while compounding organic traffic typically takes 3 to 6 months depending on niche competition and authority.",
      },
      {
        q: "Why avoid broad keywords like 'website' or 'SEO' as the main target?",
        a: "Broad single-word queries are dominated by global directories and SaaS giants. Targeting specific service + location, problem, and buyer-intent queries brings qualified prospects faster.",
      },
    ],
  },
  {
    index: "03",
    slug: "ai-automation",
    categoryLabel: "Workflow & Lead Automation",
    title: "AI Lead Capture & Operations Automation",
    shortTitle: "AI workflow automation",
    headline: "Respond to every inquiry in seconds on WhatsApp and email",
    summary:
      "Practical AI and webhook workflows that qualify inbound leads, follow up on WhatsApp and email, sync CRM records, and remove hours of manual copy-paste admin work.",
    directAnswer:
      "WhatsApp and AI lead automation starts from ₹15,000 and connects website forms, webhooks, Meta WhatsApp Cloud API, and email alerts—confirming customer inquiries immediately, capturing structured requirements, and routing clean briefs to your inbox without off-policy AI hallucinations.",
    metaDescription:
      "Custom WhatsApp and email lead automation, CRM integrations, e-commerce follow-ups, and reliable AI workflows with human guardrails.",
    idealFor: [
      "Local businesses losing leads because nobody replies to web forms or missed inquiries within minutes",
      "Agencies drowning in manual client onboarding, reporting, and lead qualification tasks",
      "E-commerce teams automating pre-sale sizing/spec answers, cart nudges, and support triage",
    ],
    deliverables: [
      "Automated WhatsApp + email lead acknowledgment and structured qualification flow",
      "CRM, Google Sheets, Notion, or Webhook sync with deduplication and error alerts",
      "Guardrailed AI summarization and draft replies using your actual pricing and service rules",
      "E-commerce order, inquiry, and abandoned-cart follow-up automations",
    ],
    processSteps: [
      {
        step: "Bottleneck mapping",
        detail:
          "Audit where leads wait too long or where your team spends manual hours copying data between tools.",
      },
      {
        step: "Reliable workflow build",
        detail:
          "Implement deterministic triggers, validation checks, and LLM steps only where natural language helps.",
      },
      {
        step: "Monitoring & handoff",
        detail:
          "Add failure notifications, human escalation rules, and clean logs so automations never fail silently.",
      },
    ],
    stack: [
      "WhatsApp Business API",
      "Webhooks & REST APIs",
      "n8n / Node Workers",
      "OpenAI / Gemini APIs",
      "Resend / SMTP",
    ],
    faq: [
      {
        q: "Will an AI bot send inaccurate promises to my customers?",
        a: "No. Customer-facing workflows stay bounded to your approved facts, collect structured details, and hand off edge cases cleanly to you on WhatsApp or email.",
      },
      {
        q: "Do I need expensive monthly enterprise software?",
        a: "Most local, agency, and e-commerce automations run reliably on lightweight webhooks, standard email APIs, and transparent usage-based tooling.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return services.find((service) => service.slug === slug);
}
