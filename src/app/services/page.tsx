import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services — Fullstack Apps, Local & E-Commerce SEO, AI Automation",
  description:
    "Explore fullstack web development, local/technical/e-commerce SEO, and WhatsApp/email AI automation services built as one cohesive lead engine.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
  ]);

  return (
    <>
      <JsonLd id="services-breadcrumb" data={breadcrumb} />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[12px] text-[var(--accent)]">Services</p>
          <h1 className="mt-3 max-w-3xl text-[36px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Fullstack builds, buyer-intent SEO, and automated lead handling
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-7 text-[var(--ink-secondary)]">
            Hire for a single focused layer or combine all three so your website
            loads fast, ranks for high-intent local and commercial queries, and
            answers prospects automatically on WhatsApp and email in{" "}
            {siteConfig.city} or remotely.
          </p>

          <div className="mt-12 space-y-6">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx === 0 ? 0 : 50}>
                <article className="studio-card-hover grid gap-8 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-8 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                  <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                    {service.index} · {service.categoryLabel}
                  </span>
                  <h2 className="mt-2 text-[26px] font-medium leading-[1.2] text-[var(--ink-primary)]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
                    {service.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[12px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex min-w-0 flex-col justify-between border-t border-[var(--border-hairline)] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <p className="font-mono text-[12px] text-[var(--ink-muted)]">
                      Key deliverables
                    </p>
                    <ul className="mt-3 space-y-2 text-[14px] text-[var(--ink-secondary)]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services/${service.slug}/`}
                    className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
                  >
                    <span>View full scope & FAQ</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
