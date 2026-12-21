import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insights } from "@/data/insights";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "SEO, Web Engineering & AI Automation Guides",
  description:
    "Practical guides on ranking local and e-commerce websites, avoiding broad-keyword traps, and building reliable WhatsApp lead automation.",
  alternates: {
    canonical: "/insights/",
  },
};

export default function InsightsIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights/" },
  ]);

  return (
    <>
      <JsonLd id="insights-breadcrumb" data={breadcrumb} />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[12px] text-[var(--accent)]">Insights</p>
          <h1 className="mt-3 max-w-3xl text-[36px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Playbooks on technical SEO, conversion sites, and WhatsApp automation
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-7 text-[var(--ink-secondary)]">
            Written for local business owners, agency leads, and e-commerce
            teams who want clear answers without vague agency jargon.
          </p>

          <Reveal>
            <div className="mt-12 divide-y divide-[var(--border-hairline)] rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              {insights.map((article) => (
                <article key={article.slug} className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
                    <span>
                      {article.index} · {article.category}
                    </span>
                    <span>
                      {article.publishedAt} · {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 text-[22px] font-medium leading-[1.25] text-[var(--ink-primary)]">
                    <Link
                      href={`/insights/${article.slug}/`}
                      className="studio-transition hover:text-[var(--accent)]"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 max-w-3xl text-[15px] leading-6 text-[var(--ink-secondary)]">
                    {article.summary}
                  </p>
                  <Link
                    href={`/insights/${article.slug}/`}
                    className="group mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
                  >
                    <span>Read guide</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
