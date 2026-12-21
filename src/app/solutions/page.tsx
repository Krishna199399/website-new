import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Solutions for Local Businesses, Agencies & E-Commerce Brands",
  description:
    "Tailored web engineering, local/e-commerce SEO, and WhatsApp lead automation playbooks built for city businesses, agencies, and online stores.",
  alternates: {
    canonical: "/solutions/",
  },
};

export default function SolutionsIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions/" },
  ]);

  return (
    <>
      <JsonLd id="solutions-breadcrumb" data={breadcrumb} />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[12px] text-[var(--accent)]">Solutions</p>
          <h1 className="mt-3 max-w-3xl text-[36px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Built around how your buyers actually search and inquire
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-7 text-[var(--ink-secondary)]">
            A local clinic, a digital marketing agency, and an online store need
            very different search pages and automation triggers. Pick your track
            below.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {solutions.map((solution, idx) => (
              <Reveal
                key={solution.slug}
                delayMs={idx === 0 ? 0 : idx === 1 ? 50 : 100}
                className="flex min-w-0"
              >
                <article className="studio-card-hover flex w-full flex-col justify-between rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
                <div>
                  <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                    {solution.index} · {solution.audienceTitle}
                  </span>
                  <h2 className="mt-3 text-[22px] font-medium leading-[1.25] text-[var(--ink-primary)]">
                    {solution.headline}
                  </h2>
                  <p className="mt-3 text-[14px] leading-6 text-[var(--ink-secondary)]">
                    {solution.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4 text-[13px] leading-5 text-[var(--ink-secondary)]">
                    {solution.painPoints.map((pain) => (
                      <li key={pain}>· {pain}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/solutions/${solution.slug}/`}
                  className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
                >
                  <span>{solution.ctaLabel}</span>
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
