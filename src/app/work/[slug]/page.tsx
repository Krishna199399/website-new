import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd, buildCaseStudyJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return buildPageMetadata({
    title: study.title,
    description: study.summary,
    path: `/work/${study.slug}/`,
    type: "article",
    publishedTime: study.publishedAt,
    modifiedTime: study.publishedAt,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work/" },
    { name: study.title, path: `/work/${study.slug}/` },
  ]);
  const articleJsonLd = buildCaseStudyJsonLd(study);

  return (
    <>
      <JsonLd id={`breadcrumb-${study.slug}`} data={breadcrumb} />
      <JsonLd id={`case-${study.slug}`} data={articleJsonLd} />

      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work/"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-secondary)] studio-transition hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>All case studies</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[12px] text-[var(--accent)]">
              {study.index} · {study.segmentLabel}
            </span>
            {study.isConfidential ? (
              <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--accent-tint)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                Confidential NDA build — client name & URL anonymized
              </span>
            ) : study.isTemplate ? (
              <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                Blueprint template — replace with verified project data
              </span>
            ) : null}
          </div>

          <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
            {study.title}
          </h1>
          <p className="mt-4 text-[17px] leading-7 text-[var(--ink-secondary)]">
            {study.summary}
          </p>

          <DirectAnswerCard
            label="Architecture summary"
            text={study.directAnswer}
            href="/pricing/"
            linkLabel="Compare build scopes"
          />

          <div className="mt-8 grid gap-4 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:grid-cols-3">
            {study.metricsToPopulate.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono text-[12px] text-[var(--ink-muted)]">
                  {metric.label}
                </p>
                <p className="mt-1 text-[16px] font-medium text-[var(--ink-primary)]">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <section className="mt-10">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              The bottleneck
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-[var(--ink-secondary)]">
              {study.challenge}
            </p>
          </section>

          <section className="mt-8 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              System architecture built
            </h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
              {study.architectureBuilt.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              Deliverable scope & stack
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-6 text-[var(--ink-secondary)]">
              {study.deliverableOutcomes.map((outcome) => (
                <li key={outcome} className="flex gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--positive)]"
                    strokeWidth={1.5}
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[12px] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>

      <CtaBand
        heading="Want a system like this built for your business"
        whatsappContext={`Hi — I reviewed the "${study.title}" architecture and want to discuss a similar build.`}
      />
    </>
  );
}
