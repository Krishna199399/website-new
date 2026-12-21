import Link from "next/link";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  sanitizePhoneDigits,
} from "@/lib/contact";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";

export function SiteFooter() {
  const phoneDigits = sanitizePhoneDigits(siteConfig.whatsappNumber);
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hi ${siteConfig.ownerName} — I'd like to discuss a project for my business.`
  );
  const mailUrl = buildMailtoUrl(
    siteConfig.contactEmail,
    `Project inquiry — ${siteConfig.brandName}`,
    `Hi ${siteConfig.ownerName},\n\nI would like to discuss building or improving a website, SEO, or automation workflow.\n`
  );

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-card)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12 lg:gap-12">
          <div className="min-w-0 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid h-6 w-6 place-items-center rounded-[6px] bg-[var(--ink-primary)] font-mono text-[11px] font-medium text-[var(--bg-card)]"
              >
                01
              </span>
              <span className="text-[17px] font-medium text-[var(--ink-primary)]">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-6 text-[var(--ink-secondary)]">
              {siteConfig.brandTagline}
            </p>
            <div className="mt-6 space-y-2.5 text-[14px] text-[var(--ink-secondary)]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" strokeWidth={1.5} />
                <span>
                  {siteConfig.city}, {siteConfig.region} · Remote Worldwide
                </span>
              </div>
              {phoneDigits ? (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" strokeWidth={1.5} />
                  <a
                    href={`tel:+${phoneDigits}`}
                    className="tabular-nums underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--ink-primary)]"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              ) : null}
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" strokeWidth={1.5} />
                <a
                  href={mailUrl}
                  className="min-w-0 break-all underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--ink-primary)] sm:break-normal"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare
                  className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                  strokeWidth={1.5}
                />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--ink-primary)]"
                >
                  WhatsApp ({siteConfig.phoneDisplay})
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-[13px] font-medium text-[var(--ink-primary)]">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--ink-secondary)]">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="studio-transition hover:text-[var(--ink-primary)]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-medium text-[var(--ink-primary)]">
              Solutions
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--ink-secondary)]">
              {solutions.map((solution) => (
                <li key={solution.slug}>
                  <Link
                    href={`/solutions/${solution.slug}/`}
                    className="studio-transition hover:text-[var(--ink-primary)]"
                  >
                    {solution.audienceTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[13px] font-medium text-[var(--ink-primary)]">
              Resources
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--ink-secondary)]">
              <li>
                <Link href="/about/" className="studio-transition hover:text-[var(--ink-primary)]">
                  About {siteConfig.ownerName}
                </Link>
              </li>
              <li>
                <Link
                  href="/web-developer-seo-belagavi/"
                  className="studio-transition hover:text-[var(--ink-primary)]"
                >
                  Belagavi Local SEO
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing/"
                  className="studio-transition hover:text-[var(--ink-primary)]"
                >
                  Pricing & scope
                </Link>
              </li>
              <li>
                <Link href="/work/" className="studio-transition hover:text-[var(--ink-primary)]">
                  Case studies
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/growth-audit/"
                  className="studio-transition hover:text-[var(--ink-primary)]"
                >
                  Growth audit tool
                </Link>
              </li>
              <li>
                <Link
                  href="/insights/"
                  className="studio-transition hover:text-[var(--ink-primary)]"
                >
                  SEO & AI guides
                </Link>
              </li>
              <li>
                <Link
                  href="/faq/"
                  className="studio-transition hover:text-[var(--ink-primary)]"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="studio-transition hover:text-[var(--ink-primary)]"
                >
                  Start a project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-[13px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {siteConfig.brandName} · {siteConfig.city}, {siteConfig.region}
          </p>
          <p>{siteConfig.responseWindow}</p>
        </div>
      </div>
    </footer>
  );
}
