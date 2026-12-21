import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: service.shortTitle, path: `/services/${service.slug}/` },
  ]);
  const serviceJsonLd = buildServiceJsonLd(service);

  return (
    <>
      <JsonLd id={`breadcrumb-${service.slug}`} data={breadcrumb} />
      <JsonLd id={`service-${service.slug}`} data={serviceJsonLd} />

      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services/"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-secondary)] studio-transition hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>All services</span>
          </Link>

          <p className="mt-6 font-mono text-[12px] text-[var(--accent)]">
            {service.index} · {service.categoryLabel}
          </p>
          <h1 className="mt-2 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
            {service.headline}
          </h1>
          <p className="mt-4 text-[17px] leading-7 text-[var(--ink-secondary)]">
            {service.summary}
          </p>

          <DirectAnswerCard
            text={service.directAnswer}
            href="/pricing/"
            linkLabel="See starting pricing"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
              <h2 className="text-[18px] font-medium text-[var(--ink-primary)]">
                Who this is built for
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] leading-6 text-[var(--ink-secondary)]">
                {service.idealFor.map((item) => (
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

            <section className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
              <h2 className="text-[18px] font-medium text-[var(--ink-primary)]">
                Concrete deliverables
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] leading-6 text-[var(--ink-secondary)]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--positive)]"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-10 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              Execution workflow
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {service.processSteps.map((step, index) => (
                <div key={step.step} className="border-t border-[var(--border-hairline)] pt-4">
                  <p className="font-mono text-[12px] text-[var(--accent)]">
                    Step 0{index + 1}
                  </p>
                  <h3 className="mt-2 text-[16px] font-medium text-[var(--ink-primary)]">
                    {step.step}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[var(--ink-secondary)]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
              Common questions
            </h2>
            <div className="mt-4 divide-y divide-[var(--border-hairline)] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)]">
              {service.faq.map((entry) => (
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
        heading={`Want help with ${service.shortTitle.toLowerCase()}`}
        whatsappContext={`Hi — I'm interested in ${service.title}. Here is what I need:`}
      />
    </>
  );
}
