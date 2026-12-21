import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getSolutionBySlug, solutions } from "@/data/solutions";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return {};

  return buildPageMetadata({
    title: `${solution.audienceTitle} — ${solution.headline}`,
    description: solution.metaDescription,
    path: `/solutions/${solution.slug}/`,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions/" },
    { name: solution.audienceTitle, path: `/solutions/${solution.slug}/` },
  ]);

  return (
    <>
      <JsonLd id={`breadcrumb-${solution.slug}`} data={breadcrumb} />
      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/solutions/"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-secondary)] studio-transition hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>All solutions</span>
          </Link>

          <p className="mt-6 font-mono text-[12px] text-[var(--accent)]">
            {solution.index} · {solution.audienceTitle}
          </p>
          <h1 className="mt-2 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
            {solution.headline}
          </h1>
          <p className="mt-4 text-[17px] leading-7 text-[var(--ink-secondary)]">
            {solution.summary}
          </p>

          <div className="mt-6 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6">
            <p className="font-mono text-[12px] text-[var(--ink-muted)]">
              Direct answer
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[var(--ink-primary)]">
              {solution.directAnswer}
            </p>
          </div>

          <section className="mt-10 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              Common bottlenecks this solves
            </h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
              {solution.painPoints.map((pain) => (
                <li key={pain} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{pain}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              Three-layer system architecture
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {solution.systemBlueprint.map((item, idx) => (
                <div
                  key={item.layer}
                  className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
                >
                  <p className="font-mono text-[12px] text-[var(--accent)]">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-2 text-[17px] font-medium text-[var(--ink-primary)]">
                    {item.layer}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[var(--ink-secondary)]">
                    {item.whatItDoes}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8 flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-raised)]/60 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[12px] text-[var(--ink-muted)]">
                Recommended starting scope
              </p>
              <p className="mt-1 text-[16px] font-medium text-[var(--ink-primary)]">
                {solution.idealStartingPackage}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {solution.slug === "local-businesses" ? (
                <Link
                  href="/web-developer-seo-belagavi/"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent)]"
                >
                  <span>Belagavi local SEO guide</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              ) : null}
              <Link
                href="/tools/growth-audit/"
                className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                <span>Score your current setup</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              Common questions
            </h2>
            <div className="mt-4 divide-y divide-[var(--border-hairline)] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              {solution.faq.map((entry) => (
                <div key={entry.q} className="p-6">
                  <h3 className="text-[16px] font-medium text-[var(--ink-primary)]">
                    {entry.q}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[var(--ink-secondary)]">
                    {entry.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>

      <CtaBand
        heading={solution.ctaLabel}
        whatsappContext={`Hi — I run a ${solution.audienceTitle.replace("For ", "")} and want to discuss: ${solution.idealStartingPackage}.`}
      />
    </>
  );
}
