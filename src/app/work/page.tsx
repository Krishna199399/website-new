import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work & System Blueprints",
  description:
    "Architecture breakdowns for local service websites, agency Next.js delivery systems, and e-commerce SEO + WhatsApp automation builds.",
  alternates: {
    canonical: "/work/",
  },
};

export default function WorkIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work/" },
  ]);

  return (
    <>
      <JsonLd id="work-breadcrumb" data={breadcrumb} />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[12px] text-[var(--accent)]">
            Work & architectures
          </p>
          <h1 className="mt-3 max-w-3xl text-[36px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Production systems and repeatable lead architectures
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-7 text-[var(--ink-secondary)]">
            Client-facing builds delivered with agencies stay anonymized under
            confidentiality—showing the exact engineering stack, SEO setup, and
            automation flows without exposing partner brands.
          </p>

          <div className="mt-12 space-y-6">
            {caseStudies.map((study, idx) => (
              <Reveal key={study.slug} delayMs={idx === 0 ? 0 : 50}>
                <article className="studio-card-hover rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                    {study.index} · {study.segmentLabel}
                  </span>
                  {study.isConfidential ? (
                    <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--accent-tint)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)]">
                      Confidential NDA build — client anonymized
                    </span>
                  ) : study.isTemplate ? (
                    <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                      Blueprint template — add build details
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-3 text-[24px] font-medium leading-[1.2] text-[var(--ink-primary)]">
                  {study.title}
                </h2>
                <p className="mt-2.5 max-w-3xl text-[15px] leading-6 text-[var(--ink-secondary)]">
                  {study.summary}
                </p>

                <div className="mt-6 grid gap-4 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-3">
                  {study.metricsToPopulate.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-mono text-[12px] text-[var(--ink-muted)]">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/work/${study.slug}/`}
                  className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
                >
                  <span>Inspect full architecture</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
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
