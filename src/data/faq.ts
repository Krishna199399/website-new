export type FaqCategory = "local-seo" | "web-ecommerce" | "automation" | "agency";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  categoryLabel: string;
  featuredOnHome?: boolean;
  question: string;
  answer: string;
  relatedPath: string;
  relatedLabel: string;
}

export const FAQ_CATEGORIES: Array<{ id: "all" | FaqCategory; label: string }> = [
  { id: "all", label: "All topics" },
  { id: "local-seo", label: "Belagavi & Local SEO" },
  { id: "web-ecommerce", label: "Web Apps & E-Commerce" },
  { id: "automation", label: "WhatsApp & AI Automation" },
  { id: "agency", label: "Agencies & Process" },
];

export const faqs: FaqItem[] = [
  {
    id: "belagavi-local-seo-timeline",
    category: "local-seo",
    categoryLabel: "Belagavi & Local SEO",
    featuredOnHome: true,
    question:
      "How long does local SEO take for a business website in Belagavi, Karnataka?",
    answer:
      "Dedicated Belagavi service pages and Google Business Profile alignment often begin receiving search impressions within a few weeks of indexing. Competing consistently for top local positions typically takes 3 to 6 months depending on competitor authority, review cadence, and backlinks—which is why your site also converts WhatsApp and referral traffic from day one.",
    relatedPath: "/solutions/local-businesses/",
    relatedLabel: "Local business blueprint",
  },
  {
    id: "broad-vs-buyer-intent-keywords",
    category: "local-seo",
    categoryLabel: "Belagavi & Local SEO",
    featuredOnHome: true,
    question:
      "Why not target broad keywords like 'website', 'SEO', or 'AI automation' alone?",
    answer:
      "Single-word head terms are dominated by global SaaS platforms and large directories with years of backlinks. Targeting specific buyer-intent phrases—such as service plus city queries, industry use cases, and comparison guides—helps your business rank faster and attracts visitors who actually want to hire.",
    relatedPath: "/insights/why-broad-seo-keywords-fail-for-local-service-websites/",
    relatedLabel: "Read keyword strategy guide",
  },
  {
    id: "ai-search-geo-readiness",
    category: "local-seo",
    categoryLabel: "Belagavi & Local SEO",
    question:
      "How do you help a business website appear in Google AI Overviews and ChatGPT search?",
    answer:
      "AI answer engines pull primarily from well-indexed pages that demonstrate clear entity identity and direct answers. Each build uses clean heading hierarchies, self-contained answer blocks, consistent Name/Phone/Location details across HTML and Schema.org JSON-LD, and crawlable service pages rather than buried text.",
    relatedPath: "/services/local-technical-seo/",
    relatedLabel: "Technical SEO & GEO scope",
  },
  {
    id: "nextjs-vs-page-builders",
    category: "web-ecommerce",
    categoryLabel: "Web Apps & E-Commerce",
    featuredOnHome: true,
    question:
      "Why build with Next.js and TypeScript instead of a generic WordPress or no-code template?",
    answer:
      "Server-rendered Next.js pages ship clean semantic HTML, predictable Core Web Vitals, dynamic sitemaps, and native JSON-LD structured data without heavy plugin bloat. It also lets me build custom interactive tools—like readiness calculators, portals, or booking workflows—directly on your own domain.",
    relatedPath: "/services/fullstack-apps/",
    relatedLabel: "Fullstack web engineering",
  },
  {
    id: "ecommerce-whatsapp-cart-recovery",
    category: "web-ecommerce",
    categoryLabel: "Web Apps & E-Commerce",
    featuredOnHome: true,
    question:
      "Can you build an online store with Razorpay payments and automated WhatsApp follow-ups?",
    answer:
      "Yes. Previous production builds combine Next.js storefronts, Supabase backends, Razorpay payment verification, Indian pincode delivery validation, and non-blocking Meta WhatsApp Cloud notifications for order confirmations and rate-limited abandoned-cart recovery.",
    relatedPath: "/work/indian-ecommerce-digital-publishing-whatsapp-automation/",
    relatedLabel: "Inspect e-commerce architecture",
  },
  {
    id: "code-and-domain-ownership",
    category: "web-ecommerce",
    categoryLabel: "Web Apps & E-Commerce",
    question: "Will I own my domain, Git repository, and Google Search Console account?",
    answer:
      "Yes, 100%. Your domain, hosting, Git repository, Search Console, and analytics stay registered under your own accounts. There is zero platform lock-in or recurring proprietary license fee to keep your website online.",
    relatedPath: "/services/fullstack-apps/",
    relatedLabel: "View delivery model",
  },
  {
    id: "whatsapp-ai-automation-safety",
    category: "automation",
    categoryLabel: "WhatsApp & AI Automation",
    featuredOnHome: true,
    question:
      "How does WhatsApp and email lead automation work without making false promises to customers?",
    answer:
      "Customer-facing flows keep deterministic rules separate from AI generation. Forms and WhatsApp triggers validate inputs, format the prospect's requirement immediately, route summaries to your WhatsApp or inbox, and keep any automated reply strictly bounded to your approved service facts.",
    relatedPath: "/services/ai-automation/",
    relatedLabel: "Explore AI automation scope",
  },
  {
    id: "existing-website-migration-seo",
    category: "automation",
    categoryLabel: "WhatsApp & AI Automation",
    question:
      "Can you automate lead capture or speed up an existing business website without rebuilding everything?",
    answer:
      "Yes. When your existing storefront or marketing site already converts, I can wire standalone webhook intake, WhatsApp/email automation pipelines, or fix technical SEO bottlenecks, schema markup, and slow scripts without forcing an unnecessary redesign.",
    relatedPath: "/tools/growth-audit/",
    relatedLabel: "Score your current site",
  },
  {
    id: "agency-white-label-nda",
    category: "agency",
    categoryLabel: "Agencies & Process",
    featuredOnHome: true,
    question:
      "How do digital agencies work with you while keeping client projects confidential?",
    answer:
      "Agencies can engage per sprint or monthly retainer under strict NDA. Client brands, repository names, and live URLs stay completely confidential—even on this portfolio, agency-built production work is presented strictly as anonymized architecture case studies.",
    relatedPath: "/solutions/digital-agencies/",
    relatedLabel: "Agency partner track",
  },
  {
    id: "how-to-start-and-pricing-scope",
    category: "agency",
    categoryLabel: "Agencies & Process",
    question: "What do you need from me to share an accurate timeline and project quote?",
    answer:
      "Share your business type, current website URL (if you have one), and main goal—such as more Belagavi local calls, custom e-commerce features, or automated WhatsApp follow-up—via WhatsApp or the 60-second Growth Audit. You will get a clear scope breakdown within 4 business hours.",
    relatedPath: "/contact/",
    relatedLabel: "Send project brief",
  },
];

export const featuredFaqs = faqs.filter((item) => item.featuredOnHome);
