import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/contact";
import {
  buildBreadcrumbJsonLd,
  buildPricingCatalogJsonLd,
} from "@/lib/schema";
import {
  PRICING_DISCLAIMER,
  comparisonRows,
  pricingFaqs,
  pricingTiers,
} from "@/data/pricing";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Pricing — Website, Local SEO, E-Commerce & WhatsApp Automation (Starting ₹12,000)`,
  description: `Transparent starting prices at ${siteConfig.brandName}: Local business website + SEO from ₹12,000, WhatsApp automation from ₹15,000, AI chatbot / automation from ₹15,000, Custom web apps from ₹35,000, and E-commerce from ₹45,000.`,
  alternates: {
    canonical: "/pricing/",
  },
};

export default function PricingPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing/" },
  ]);
  const pricingJsonLd = buildPricingCatalogJsonLd(pricingTiers);

  return (
    <>
      <JsonLd id="pricing-breadcrumb" data={breadcrumb} />
      <JsonLd id="pricing-catalog" data={pricingJsonLd} />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[12px] text-[var(--accent)]">
            Pricing & starting scopes
          </p>
          <h1 className="mt-3 max-w-3xl text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Transparent starting prices without inflated agency overhead
          </h1>

          <div className="mt-6 max-w-3xl rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6">
            <p className="font-mono text-[12px] text-[var(--ink-muted)]">
              Direct answer
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[var(--ink-primary)]">
              Projects start from <strong>₹12,000</strong> for a local business
              website + SEO foundation, <strong>₹15,000</strong> for WhatsApp
              automation, and <strong>₹15,000</strong> for AI chatbot / workflow
              automation, <strong>₹35,000</strong> for custom web applications,
              and <strong>₹45,000</strong> for e-commerce development.{" "}
              {PRICING_DISCLAIMER}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pricingTiers.map((tier, idx) => {
              const waUrl = buildWhatsAppUrl(
                siteConfig.whatsappNumber,
                `Hi ${siteConfig.ownerName} — I'd like to enquire about "${tier.title}" (starting ${tier.startingPriceDisplay}). Here are my project details:`
              );
              return (
                <Reveal
                  key={tier.id}
                  delayMs={idx % 3 === 0 ? 0 : idx % 3 === 1 ? 50 : 100}
                  className="flex min-w-0"
                >
                  <article className="studio-card-hover flex w-full flex-col justify-between rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                          {tier.index} · {tier.typicalTimeline}
                        </span>
                        <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--accent-tint)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                          Starting price
                        </span>
                      </div>

                      <h2 className="mt-3 text-[20px] font-medium leading-[1.25] text-[var(--ink-primary)]">
                        {tier.title}
                      </h2>

                      <div className="mt-3 flex items-baseline gap-2 border-b border-[var(--border-hairline)] pb-4">
                        <span className="text-[13px] text-[var(--ink-muted)]">
                          From
                        </span>
                        <span className="text-[30px] font-medium tracking-[-0.02em] tabular-nums text-[var(--ink-primary)]">
                          {tier.startingPriceDisplay}
                        </span>
                      </div>

                      <p className="mt-3 text-[13px] text-[var(--ink-muted)]">
                        Best for: {tier.bestFor}
                      </p>
                      <p className="mt-2.5 text-[14px] leading-6 text-[var(--ink-secondary)]">
                        {tier.scopeSummary}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-[13px] leading-5 text-[var(--ink-secondary)]">
                        {tier.included.map((item) => (
                          <li key={item} className="flex gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--positive)]"
                              strokeWidth={1.5}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--border-hairline)] pt-4">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-btn inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-4 text-[13px] font-medium text-[var(--bg-card)] hover:bg-[#322c24]"
                      >
                        <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                        <span>Enquire on WhatsApp</span>
                      </a>
                      <Link
                        href={`/contact/?segment=${tier.recommendedSegment}`}
                        className="inline-flex h-9 items-center justify-center gap-1.5 text-[13px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                      >
                        <span>Request detailed quote</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div
            role="note"
            className="mt-8 flex items-start gap-3 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-raised)]/70 p-5 text-[14px] leading-6 text-[var(--ink-secondary)]"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
            <p>
              <strong className="font-medium text-[var(--ink-primary)]">
                Billing transparency:
              </strong>{" "}
              {PRICING_DISCLAIMER}
            </p>
          </div>

          <section className="mt-14">
            <h2 className="text-[24px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
              Starting price overview by service
            </h2>
            <div className="mt-5 overflow-x-auto rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-raised)]/60">
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Service
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--accent)]">
                      Starting price
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Typical timeline
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Quick enquiry
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {pricingTiers.map((tier) => {
                    const rowWa = buildWhatsAppUrl(
                      siteConfig.whatsappNumber,
                      `Hi ${siteConfig.ownerName} — I'd like an estimate for ${tier.title} (starting ${tier.startingPriceDisplay}).`
                    );
                    return (
                      <tr key={tier.id}>
                        <th scope="row" className="px-5 py-4 font-medium text-[var(--ink-primary)]">
                          {tier.title}
                        </th>
                        <td className="px-5 py-4 font-mono font-medium tabular-nums text-[var(--ink-primary)]">
                          {tier.startingPriceDisplay}+
                        </td>
                        <td className="px-5 py-4 text-[var(--ink-secondary)]">
                          {tier.typicalTimeline}
                        </td>
                        <td className="px-5 py-4">
                          <a
                            href={rowWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                          >
                            <span>WhatsApp quote</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-[24px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
              Hiring a solo engineer vs. an agency vs. DIY templates
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[var(--ink-secondary)]">
              Side-by-side breakdown of cost structure, technical SEO quality,
              and inquiry follow-up speed.
            </p>

            <div className="mt-6 overflow-x-auto rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-raised)]/60">
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Decision factor
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--accent)]">
                      {siteConfig.brandName} (Direct)
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      Typical Digital Agency
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-medium text-[var(--ink-primary)]">
                      DIY Page Builder
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {comparisonRows.map((row) => (
                    <tr key={row.factor}>
                      <th scope="row" className="px-5 py-4 font-medium text-[var(--ink-primary)]">
                        {row.factor}
                      </th>
                      <td className="px-5 py-4 text-[var(--ink-primary)]">
                        {row.freelancerDirect}
                      </td>
                      <td className="px-5 py-4 text-[var(--ink-secondary)]">
                        {row.agencyRetainer}
                      </td>
                      <td className="px-5 py-4 text-[var(--ink-secondary)]">
                        {row.diyTemplate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-[24px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
              Common scoping & pricing questions
            </h2>
            <div className="mt-5 divide-y divide-[var(--border-hairline)] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              {pricingFaqs.map((item) => (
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
      </section>

      <CtaBand
        heading="Want an exact quote scoped to your business"
        description="Message on WhatsApp or run the 60-second Growth Audit—you will get an itemized scope recommendation within 4 business hours."
      />
    </>
  );
}
