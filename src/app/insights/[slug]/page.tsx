import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getInsightBySlug, insights } from "@/data/insights";
import { buildPageMetadata } from "@/lib/metadata";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { AuthorCard } from "@/components/AuthorCard";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.title,
    description: article.metaDescription,
    path: `/insights/${article.slug}/`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt ?? article.publishedAt,
  });
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights/" },
    { name: article.title, path: `/insights/${article.slug}/` },
  ]);
  const articleJsonLd = buildArticleJsonLd(article, "/insights");

  return (
    <>
      <JsonLd id={`breadcrumb-${article.slug}`} data={breadcrumb} />
      <JsonLd id={`article-${article.slug}`} data={articleJsonLd} />

      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights/"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-secondary)] studio-transition hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>All guides</span>
          </Link>

          <p className="mt-6 font-mono text-[12px] text-[var(--accent)]">
            {article.category} · Published {article.publishedAt}
            {article.updatedAt && article.updatedAt !== article.publishedAt
              ? ` · Updated ${article.updatedAt}`
              : ""}{" "}
            · {article.readTime}
          </p>
          <h1 className="mt-2 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[40px]">
            {article.title}
          </h1>

          <div className="mt-6 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
            <p className="font-mono text-[12px] text-[var(--ink-muted)]">
              Direct summary
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[var(--ink-primary)]">
              {article.directAnswer}
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[22px] font-medium leading-[1.25] text-[var(--ink-primary)]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-7 text-[var(--ink-secondary)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="mt-4 space-y-2 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 text-[14px] leading-6 text-[var(--ink-secondary)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {article.comparisonTable ? (
            <section className="mt-10 overflow-x-auto rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              <table className="w-full min-w-[480px] border-collapse text-left text-[14px]">
                <caption className="border-b border-[var(--border-hairline)] px-5 py-3 text-left font-mono text-[12px] text-[var(--ink-muted)]">
                  {article.comparisonTable.caption}
                </caption>
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-raised)]/50">
                    {article.comparisonTable.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="px-5 py-3 font-medium text-[var(--ink-primary)]"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {article.comparisonTable.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => (
                        <td
                          key={cell}
                          className={`px-5 py-3.5 ${
                            index === 0
                              ? "font-medium text-[var(--ink-primary)]"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ) : null}

          <AuthorCard />
        </div>
      </article>

      <CtaBand />
    </>
  );
}
