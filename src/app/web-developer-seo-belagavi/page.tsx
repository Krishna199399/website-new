import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageSquare, Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/contact";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { absoluteUrl } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { SplitText } from "@/components/motion";

export const metadata: Metadata = {
  title: `Web Developer & Local SEO Specialist in Belagavi, Karnataka`,
  description: `Hire ${siteConfig.ownerName} in Belagavi, Karnataka for custom Next.js business websites, Google Map Pack local SEO, and automated WhatsApp inquiry follow-ups.`,
  alternates: {
    canonical: "/web-developer-seo-belagavi/",
  },
};

const BELAGAVI_SECTORS = [
  {
    sector: "Clinics, dental & diagnostics",
    searchPattern: "treatment + Belagavi / area searches",
    conversionFlow: "Service pages + instant WhatsApp appointment slot capture",
  },
  {
    sector: "Coaching & training institutes",
    searchPattern: "course + certification + Belagavi",
    conversionFlow: "Syllabus pages + downloadable PDF/WhatsApp admission inquiry",
  },
  {
    sector: "Showrooms, interiors & real estate",
    searchPattern: "product category + Belagavi / Karnataka",
    conversionFlow: "Fast mobile photo galleries + site-visit callback automation",
  },
  {
    sector: "B2B distributors & manufacturers",
    searchPattern: "industrial supplier + Karnataka / Belagavi",
    conversionFlow: "Technical spec catalogs + RFQ email & WhatsApp brief routing",
  },
];

const LOCAL_CHECKLIST = [
  "Consistent Name, Address/Service Area, and Phone (+91 81058 29199) matched across website, footer, and Google Business Profile",
  "Dedicated service URLs instead of stuffing every Belagavi offering onto a single thin homepage",
  "Server-rendered LocalBusiness and Service Schema.org JSON-LD so Google Search and AI answers verify location cleanly",
  "Sub-second mobile pages built in Next.js for visitors browsing on 4G/5G connections",
  "Direct WhatsApp inquiry buttons and automated replies so warm prospects do not call your competitor",
];

const BELAGAVI_FAQS = [
  {
    q: "Can I meet or discuss my Belagavi business website directly with the developer?",
    a: `Yes. ${siteConfig.ownerName} is based in ${siteConfig.city}, ${siteConfig.region} and works directly with business owners over WhatsApp (+91 81058 29199), phone, or scheduled project reviews—with no sales intermediaries.`,
  },
  {
    q: "How does combining Google Business Profile with a custom website improve Belagavi leads?",
    a: "Your Google Business Profile helps nearby buyers discover you on Maps, while dedicated local service pages on your own domain provide detailed answers, trust signals, and direct WhatsApp booking workflows that Google uses to validate relevance.",
  },
  {
    q: "Should a Belagavi business create separate pages for multiple random cities it does not serve?",
    a: "No. Mass-generated city clone pages violate Google's scaled-content policies and waste crawl focus. Focus on your actual service areas in Belagavi and North Karnataka with genuinely useful service details, FAQs, and fast inquiry flows.",
  },
];

export default function BelagaviLocalPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Belagavi Web & Local SEO", path: "/web-developer-seo-belagavi/" },
  ]);

  const localServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Freelance Web Development, Local SEO & WhatsApp Automation in ${siteConfig.city}`,
    serviceType: "Web Development & Local SEO",
    url: absoluteUrl("/web-developer-seo-belagavi/"),
    areaServed: [
      { "@type": "City", name: siteConfig.city },
      { "@type": "State", name: siteConfig.region },
    ],
    provider: {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.brandName,
      url: absoluteUrl("/"),
    },
  };

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hi ${siteConfig.ownerName} — I run a business in Belagavi and want to discuss a website, local SEO, or WhatsApp automation.`
  );

  return (
    <>
      <JsonLd id="belagavi-breadcrumb" data={breadcrumb} />
      <JsonLd id="belagavi-service" data={localServiceJsonLd} />

      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-[12px] text-[var(--accent)]">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{siteConfig.city}, {siteConfig.region} · Local SEO & Fullstack</span>
          </div>

          <h1 className="mt-4 max-w-3xl text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[44px]">
            <SplitText text="Web development & local SEO built for" immediate />{" "}
            <SplitText
              text="Belagavi businesses"
              className="serif-accent"
              immediate
              delay={0.14}
            />
          </h1>

          <div className="mt-6 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
            <p className="font-mono text-[12px] text-[var(--ink-muted)]">
              Direct answer
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[var(--ink-primary)]">
              Businesses in Belagavi, Karnataka get consistent inbound leads when
              three pieces work together: a fast mobile-first website tailored to
              exact local services, clean Google Business Profile and LocalBusiness
              schema alignment, and instant WhatsApp inquiry automation so warm
              local searches turn into booked calls before prospects move on.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-btn inline-flex h-11 items-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-5 text-[14px] font-medium text-[var(--bg-card)] hover:bg-[#322c24]"
            >
              <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
              <span>Chat on WhatsApp ({siteConfig.phoneDisplay})</span>
            </a>
            <Link
              href="/tools/growth-audit/"
              className="studio-btn inline-flex h-11 items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 text-[14px] font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-raised)]"
            >
              <Search className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
              <span>Score your Belagavi site in 60 sec</span>
            </Link>
          </div>

          <section className="mt-12">
            <h2 className="text-[22px] font-medium text-[var(--ink-primary)]">
              High-intent local sectors & lead architectures
            </h2>
            <div className="mt-5 overflow-x-auto rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-raised)]/60">
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Local sector
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Target buyer query pattern
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Recommended conversion flow
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {BELAGAVI_SECTORS.map((row) => (
                    <tr key={row.sector}>
                      <th scope="row" className="px-5 py-4 font-medium text-[var(--ink-primary)]">
                        {row.sector}
                      </th>
                      <td className="px-5 py-4 font-mono text-[13px] text-[var(--ink-secondary)]">
                        {row.searchPattern}
                      </td>
                      <td className="px-5 py-4 text-[var(--ink-secondary)]">
                        {row.conversionFlow}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              What every Belagavi local SEO build includes
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] leading-6 text-[var(--ink-secondary)]">
              {LOCAL_CHECKLIST.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--positive)]"
                    strokeWidth={1.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-5 border-t border-[var(--border-hairline)] pt-5 text-[14px] font-medium">
              <Link
                href="/solutions/local-businesses/"
                className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                <span>See full local blueprint</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/pricing/"
                className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[var(--accent)]"
              >
                <span>View engagement models</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-[22px] font-medium text-[var(--ink-primary)]">
              Questions from Belagavi business owners
            </h2>
            <div className="mt-4 divide-y divide-[var(--border-hairline)] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              {BELAGAVI_FAQS.map((item) => (
                <div key={item.q} className="p-6">
                  <h3 className="text-[16px] font-medium text-[var(--ink-primary)]">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[var(--ink-secondary)]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>

      <CtaBand
        heading="Grow your Belagavi business visibility and WhatsApp leads"
        whatsappContext={`Hi ${siteConfig.ownerName} — I'm based in Belagavi and want to plan a website + local SEO build.`}
      />
    </>
  );
}
