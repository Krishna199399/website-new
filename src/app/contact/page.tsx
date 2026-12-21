import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  sanitizePhoneDigits,
} from "@/lib/contact";
import { buildBreadcrumbJsonLd, buildContactPageJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { LeadIntakeForm } from "@/components/LeadIntakeForm";

export const metadata: Metadata = {
  title: `Contact ${siteConfig.ownerName} in ${siteConfig.city} — WhatsApp & Email`,
  description: `Start a conversation with ${siteConfig.ownerName} in ${siteConfig.city}, ${siteConfig.region} via WhatsApp (${siteConfig.phoneDisplay}) or email for websites, local/e-commerce SEO, or AI automation.`,
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ]);
  const contactJsonLd = buildContactPageJsonLd();
  const phoneDigits = sanitizePhoneDigits(siteConfig.whatsappNumber);

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hi ${siteConfig.ownerName} — I'd like to discuss a website, SEO, or AI automation project.`
  );
  const mailUrl = buildMailtoUrl(
    siteConfig.contactEmail,
    `Project inquiry — ${siteConfig.brandName}`,
    `Hi ${siteConfig.ownerName},\n\nI'd like to discuss a project for my business.\n`
  );

  return (
    <>
      <JsonLd id="contact-breadcrumb" data={breadcrumb} />
      <JsonLd id="contact-schema" data={contactJsonLd} />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="font-mono text-[12px] text-[var(--accent)]">
                Contact
              </p>
              <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
                Direct WhatsApp and email intake
              </h1>
              <p className="mt-4 text-[16px] leading-7 text-[var(--ink-secondary)]">
                Share your website or bottleneck. You will get an honest look at
                what will actually move leads first—whether that is a new site,
                local SEO structure, or WhatsApp automation.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 studio-transition hover:border-[var(--border-strong)]"
                >
                  <MessageSquare
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-[var(--ink-primary)]">
                      Message on WhatsApp ({siteConfig.phoneDisplay})
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                      Fastest channel for {siteConfig.city} businesses, quick audits,
                      and scope questions.
                    </p>
                  </div>
                </a>

                {phoneDigits ? (
                  <a
                    href={`tel:+${phoneDigits}`}
                    className="flex items-start gap-3.5 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 studio-transition hover:border-[var(--border-strong)]"
                  >
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ink-secondary)]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-[15px] font-medium tabular-nums text-[var(--ink-primary)]">
                        Call {siteConfig.phoneDisplay}
                      </p>
                      <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                        Direct call for local {siteConfig.city} & {siteConfig.region}{" "}
                        inquiries.
                      </p>
                    </div>
                  </a>
                ) : null}

                <a
                  href={mailUrl}
                  className="flex items-start gap-3.5 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 studio-transition hover:border-[var(--border-strong)]"
                >
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ink-secondary)]"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <p className="break-all text-[15px] font-medium text-[var(--ink-primary)] sm:break-normal">
                      {siteConfig.contactEmail}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                      Best for agency specs, RFP links, and detailed project docs.
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ink-muted)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[15px] font-medium text-[var(--ink-primary)]">
                      {siteConfig.serviceAreaLabel}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                      {siteConfig.responseWindow}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[460px] rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 text-[14px] text-[var(--ink-muted)]">
                    Loading intake form...
                  </div>
                }
              >
                <LeadIntakeForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
