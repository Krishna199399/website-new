import type { ClientSegment } from "../lib/contact";

export interface CaseStudy {
  slug: string;
  index: string;
  isTemplate: boolean;
  isConfidential?: boolean;
  segment: ClientSegment;
  segmentLabel: string;
  title: string;
  summary: string;
  directAnswer: string;
  publishedAt: string;
  challenge: string;
  architectureBuilt: string[];
  stack: string[];
  deliverableOutcomes: string[];
  metricsToPopulate: Array<{
    label: string;
    value: string;
  }>;
}

/**
 * NDA-safe anonymized production case studies.
 * Client names, agency partners, and production URLs are intentionally omitted.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "indian-ecommerce-digital-publishing-whatsapp-automation",
    index: "01",
    isTemplate: false,
    isConfidential: true,
    segment: "ecommerce",
    segmentLabel: "E-Commerce & Automation",
    title: "Indian E-Commerce & Digital Publishing Platform with WhatsApp Cart Recovery",
    summary:
      "Anonymized production build: Next.js + Supabase + Razorpay storefront selling physical and digital products with a protected reader, dispatch portal, and Meta WhatsApp Cloud automation.",
    directAnswer:
      "This production build combined physical e-commerce and paid digital guides inside a single Next.js + Supabase + Razorpay platform, pairing Indian pincode validation and dispatch portals with Meta WhatsApp Cloud order alerts, 24-hour cooled-down cart recovery, and rule-based catalog assistance.",
    publishedAt: "2026-12-17",
    challenge:
      "The business needed to sell physical inventory alongside paid digital guidebooks, support Indian pincode delivery and Razorpay payments, protect digital content from unauthorized redistribution, and follow up on abandoned carts automatically without manual staff effort.",
    architectureBuilt: [
      "Fullstack Next.js + React storefront backed by Supabase with OTP authentication, saved address autocomplete, Indian pincode lookup, and Razorpay checkout + webhook verification",
      "Protected digital reader enforcing preview-vs-owned page gating, reading progress sync, page watermarking, and DevTools/screenshot deterrents",
      "Internal admin and packing/dispatch portals featuring scoped staff column access and batch .docx/.xlsx invoice and order exports",
      "Non-blocking Meta WhatsApp Cloud API integration with AES-256-GCM token decryption, transactional order confirmations, 24-hour cooled-down abandoned-cart recovery, email alerts, and a rule-based catalog assistant",
      "Dedicated product and digital guidebook routes with server-rendered Schema.org JSON-LD (WebSite en-IN and INR Offer metadata)",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Razorpay",
      "Meta WhatsApp Cloud API",
      "Nodemailer",
      "Schema.org JSON-LD",
    ],
    deliverableOutcomes: [
      "Unified physical and digital product checkout in one storefront",
      "Automated WhatsApp order confirmations and 24-hour rate-limited cart recovery",
      "Zero-API-cost catalog chat assistant grounded directly in live prices and stock",
      "Client identity and brand URL kept confidential under NDA",
    ],
    metricsToPopulate: [
      { label: "Client status", value: "Anonymized (NDA-safe)" },
      { label: "Automation stack", value: "WhatsApp Cloud + Email" },
      { label: "Payments & backend", value: "Razorpay + Supabase" },
    ],
  },
  {
    slug: "headless-cms-training-academy-seo-student-portal",
    index: "02",
    isTemplate: false,
    isConfidential: true,
    segment: "agency",
    segmentLabel: "Agency CMS & Education",
    title: "Headless CMS Training Academy, SEO Architecture & Student Portal",
    summary:
      "Anonymized production build: Next.js 16 + Payload CMS 3 platform combining course pages, paginated blog publishing, SEO/redirect plugins, a student portal, and Playwright + Vitest test coverage.",
    directAnswer:
      "Built on Next.js 16 and Payload CMS 3 with SQLite, this anonymized platform let academy editors publish courses and articles independently while preserving URL redirects, automated sitemap coverage, an authenticated student portal, and Vitest + Playwright regression checks.",
    publishedAt: "2026-12-17",
    challenge:
      "An academy needed marketing teams to manage course pages, media galleries, and editorial articles independently while maintaining clean SEO redirects, a dedicated student portal, and automated pre-deploy regression tests.",
    architectureBuilt: [
      "Next.js 16 + Payload CMS 3 architecture backed by SQLite with live preview routes, custom header/footer globals, and Payload Form Builder workflows",
      "Dynamic course pages, paginated editorial blog routes, site-wide search, and an authenticated Student Portal",
      "Technical SEO & migration hygiene powered by @payloadcms/plugin-seo, @payloadcms/plugin-redirects, @payloadcms/plugin-search, and next-sitemap",
      "Automated quality verification suite using Vitest integration tests and Playwright end-to-end browser tests",
    ],
    stack: [
      "Next.js 16",
      "Payload CMS 3",
      "TypeScript",
      "SQLite",
      "Playwright",
      "Vitest",
      "Payload SEO Plugin",
    ],
    deliverableOutcomes: [
      "Editorial team publishes courses and articles without developer bottlenecks",
      "Automated redirect and SEO metadata management baked into CMS workflows",
      "Protected regression suite spanning integration and E2E user flows",
      "Client identity and brand URL kept confidential under NDA",
    ],
    metricsToPopulate: [
      { label: "Client status", value: "Anonymized (NDA-safe)" },
      { label: "CMS & SEO", value: "Payload 3 + Redirects" },
      { label: "Verification", value: "Vitest + Playwright" },
    ],
  },
  {
    slug: "multi-tier-field-crm-pos-ecommerce-operations",
    index: "03",
    isTemplate: false,
    isConfidential: true,
    segment: "local",
    segmentLabel: "Operations CRM & Commerce",
    title: "Multi-Tier Field CRM, POS Billing & E-Commerce Operations Suite",
    summary:
      "Anonymized production build: React 19 + Vite platform pairing a public storefront and checkout with POS billing, inventory tracking, KYC verification, field visit logging, and hierarchical manager analytics.",
    directAnswer:
      "Designed for multi-tier distribution networks, this anonymized React 19 application unified a customer-facing storefront, POS billing, batch inventory, KYC approvals, and district/zonal manager commission analytics into one role-scoped web operations portal.",
    publishedAt: "2026-12-17",
    challenge:
      "Regional distribution teams needed one unified web application serving public online shoppers alongside field advisors, stock shops, POS counters, KYC/payout approvals, and multi-level area/zonal/state performance dashboards.",
    architectureBuilt: [
      "Public React 19 storefront with category browsing, product detail pages, cart, checkout, payment proof verification, and customer order tracking",
      "Role-scoped operations portals for field advisors, stock shops, and area/district/zonal/state managers with hierarchy management",
      "POS billing, inventory & batch tracking, KYC workflows, benefit claims, commission calculation, and bank payout management",
      "Analytical tables and revenue charts built with TanStack Table, Recharts, React Router v7, Zod validation, and shadcn UI primitives",
    ],
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "TanStack Table",
      "Recharts",
      "React Router v7",
      "Zod",
    ],
    deliverableOutcomes: [
      "Replaced fragmented manual spreadsheets with role-based web workflows",
      "Unified public e-commerce orders, POS sales, and stock shop inventory",
      "Automated multi-tier commission and payout visibility across territories",
      "Client identity and brand URL kept confidential under NDA",
    ],
    metricsToPopulate: [
      { label: "Client status", value: "Anonymized (NDA-safe)" },
      { label: "Modules shipped", value: "Storefront + POS + CRM" },
      { label: "Frontend stack", value: "React 19 + TanStack" },
    ],
  },
  {
    slug: "b2b-consulting-technical-seo-rate-limited-intake",
    index: "04",
    isTemplate: false,
    isConfidential: true,
    segment: "agency",
    segmentLabel: "B2B Web & Technical SEO",
    title: "B2B Consulting Website with Technical SEO & Rate-Limited Lead Intake",
    summary:
      "Anonymized production build: Next.js B2B consulting site with dynamic service routes, programmatic sitemap/robots generation, Zod form validation, IP rate-limiting, honeypot spam protection, and SMTP lead delivery.",
    directAnswer:
      "Engineered in Next.js for a B2B consultancy under NDA, this system combined clean dynamic service landing pages and programmatic sitemap/robots routes with an IP rate-limited, Zod-validated, honeypot-protected contact endpoint and automated SMTP dispatch.",
    publishedAt: "2026-12-17",
    challenge:
      "A specialized B2B consulting firm needed dedicated capability and service landing pages engineered to index cleanly while protecting inquiry endpoints from spam and unreliable form submissions.",
    architectureBuilt: [
      "Next.js multi-route site with dedicated capability pages and dynamic /services/[slug] architecture",
      "Programmatic app/sitemap.ts and app/robots.ts keeping static and dynamic service routes indexed cleanly",
      "Hardened POST /api/contact handler implementing per-IP rate limiting, HTML entity sanitization, honeypot bot trapping, React Hook Form + Zod validation, and Nodemailer SMTP dispatch",
    ],
    stack: [
      "Next.js",
      "Tailwind CSS v4",
      "React Hook Form",
      "Zod",
      "Nodemailer",
      "Framer Motion / GSAP",
    ],
    deliverableOutcomes: [
      "Clean URL taxonomy separating core services and technical expertise",
      "Spam-resistant inquiry pipeline with rate limiting and input sanitization",
      "Server-rendered metadata and programmatic sitemap maintenance",
      "Client identity and brand URL kept confidential under NDA",
    ],
    metricsToPopulate: [
      { label: "Client status", value: "Anonymized (NDA-safe)" },
      { label: "SEO & routing", value: "Dynamic services + sitemap" },
      { label: "Lead security", value: "Rate-limit + Honeypot" },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
