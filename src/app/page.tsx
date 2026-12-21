import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  Code2,
  Mail,
  MessageSquare,
  Search,
  ShoppingBag,
  Store,
  Workflow,
} from "lucide-react";
import { absoluteUrl, siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { caseStudies } from "@/data/case-studies";
import { insights } from "@/data/insights";
import { featuredFaqs } from "@/data/faq";
import { HeroStackPreview } from "@/components/HeroStackPreview";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { FaqSection } from "@/components/FaqSection";
import { Magnetic, SplitText } from "@/components/motion";
import { ScrollThesisBand } from "@/components/ScrollThesisBand";
import { SystemJourney } from "@/components/SystemJourney";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — Freelance Web Dev, Belagavi SEO & AI Automation`,
  description: `Freelance fullstack websites, local SEO in ${siteConfig.city}, ${siteConfig.region}, e-commerce growth, and WhatsApp/email AI automation by ${siteConfig.ownerName}.`,
  alternates: {
    canonical: absoluteUrl("/"),
  },
};

function ServiceIcon({ slug }: { slug: string }) {
  if (slug === "fullstack-apps") {
    return <Code2 className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />;
  }
  if (slug === "local-technical-seo") {
    return <Search className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />;
  }
  return <Workflow className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />;
}

function SolutionIcon({ slug }: { slug: string }) {
  if (slug === "local-businesses") {
    return <Store className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />;
  }
  if (slug === "digital-agencies") {
    return <Building2 className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />;
  }
  return <ShoppingBag className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />;
}

export default function HomePage() {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hi ${siteConfig.ownerName} — I'd like to discuss a website, SEO, or automation project.`
  );
  const mailUrl = buildMailtoUrl(
    siteConfig.contactEmail,
    `Project inquiry — ${siteConfig.brandName}`,
    `Hi ${siteConfig.ownerName},\n\nI'd like to discuss building or improving a website, search visibility, and lead follow-up.\n`
  );

  return (
    <>
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/80 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <div className="studio-enter inline-flex max-w-full items-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 text-[12px] text-[var(--ink-secondary)] sm:text-[13px]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--positive)]"
              />
              <span className="leading-snug">{siteConfig.serviceAreaLabel}</span>
            </div>

            <h1 className="mt-5 text-[32px] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)] sm:mt-6 sm:text-[48px] lg:text-[52px]">
              <SplitText text="Websites built to" immediate />{" "}
              <SplitText
                text="rank in search"
                className="serif-accent"
                immediate
                delay={0.14}
              />{" "}
              <SplitText
                text="and convert into WhatsApp leads"
                immediate
                delay={0.26}
              />
            </h1>

            <p className="studio-enter-delay-2 mt-5 max-w-xl text-[18px] leading-[1.55] text-[var(--ink-secondary)]">
              Work directly with {siteConfig.ownerName} in {siteConfig.city},{" "}
              {siteConfig.region}—combining fullstack web development, local &
              e-commerce SEO, and AI workflow automation so businesses stop
              leaking prospects.
            </p>

            <div className="studio-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-5 text-[15px] font-medium text-[var(--bg-card)] hover:bg-[#322c24]"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                <span>Chat on WhatsApp</span>
              </Magnetic>

              <Link
                href="/tools/growth-audit/"
                className="studio-btn inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 text-[15px] font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-raised)]"
              >
                <Calculator className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
                <span>Run 60-sec growth audit</span>
              </Link>
            </div>

            <div className="studio-enter-delay-3 mt-7 flex flex-col gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-5 text-[13px] text-[var(--ink-muted)] sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={mailUrl}
                className="inline-flex min-w-0 items-center gap-2 break-all text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] sm:break-normal"
              >
                <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{siteConfig.contactEmail}</span>
              </a>
              <span className="hidden sm:inline">·</span>
              <span>{siteConfig.responseWindow}</span>
            </div>
          </div>

          <div className="studio-enter-delay-2 min-w-0 lg:col-span-6">
            <HeroStackPreview />
          </div>
        </div>
      </section>

      <ScrollThesisBand />

      <section className="bg-[var(--bg-page)]/85 py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] text-[var(--accent)]">
                01 · Core capabilities
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[34px]">
                Three disciplines engineered as one system
              </h2>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink-secondary)] studio-transition hover:text-[var(--ink-primary)]"
            >
              <span>All service specs</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {services.map((service, idx) => (
              <Reveal
                key={service.slug}
                delayMs={idx === 0 ? 0 : idx === 1 ? 50 : 100}
                className="flex"
              >
                <article className="studio-card-hover flex w-full flex-col justify-between rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                        {service.index}
                      </span>
                      <ServiceIcon slug={service.slug} />
                    </div>
                    <h3 className="mt-4 text-[20px] font-medium leading-[1.25] text-[var(--ink-primary)]">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-6 text-[var(--ink-secondary)]">
                      {service.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4 text-[14px] text-[var(--ink-secondary)]">
                      {service.deliverables.slice(0, 3).map((item) => (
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
                    <span>Explore {service.shortTitle.toLowerCase()}</span>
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

      <SystemJourney />

      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-card)]/90 py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] text-[var(--accent)]">
              02 · Who this helps most
            </p>
            <h2 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[34px]">
              Focused solutions for local businesses, agencies, and e-commerce
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
              Instead of chasing impossible global keywords, each build targets the
              exact searches and follow-up loops where your buyers convert.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {solutions.map((solution, idx) => (
              <Reveal
                key={solution.slug}
                delayMs={idx === 0 ? 0 : idx === 1 ? 50 : 100}
                className={`flex min-w-0 ${idx === 0 ? "lg:col-span-6" : "lg:col-span-3"}`}
              >
                <article className="studio-card-hover flex w-full flex-col justify-between rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--ink-secondary)]">
                        <SolutionIcon slug={solution.slug} />
                        <span>{solution.audienceTitle}</span>
                      </span>
                      <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                        {solution.index}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[20px] font-medium leading-[1.25] text-[var(--ink-primary)]">
                      {solution.headline}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-6 text-[var(--ink-secondary)]">
                      {solution.summary}
                    </p>

                    {idx === 0 ? (
                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        {solution.systemBlueprint.map((layer) => (
                          <div
                            key={layer.layer}
                            className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3.5"
                          >
                            <p className="text-[13px] font-medium text-[var(--ink-primary)]">
                              {layer.layer}
                            </p>
                            <p className="mt-1 text-[12px] leading-5 text-[var(--ink-secondary)]">
                              {layer.whatItDoes}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}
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

      <section className="py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] text-[var(--accent)]">
                03 · Selected work
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[34px]">
                Shipped systems across e-commerce, CMS, operations, and B2B
              </h2>
            </div>
            <Link
              href="/work/"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink-secondary)] studio-transition hover:text-[var(--ink-primary)]"
            >
              <span>View all 4 case studies</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {caseStudies.map((study, idx) => (
              <Reveal
                key={study.slug}
                delayMs={idx % 2 === 0 ? 0 : 50}
                className="flex"
              >
                <article className="studio-card-hover flex w-full flex-col justify-between rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                        {study.segmentLabel}
                      </span>
                      {study.isConfidential ? (
                        <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--accent-tint)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                          NDA-safe build
                        </span>
                      ) : study.isTemplate ? (
                        <span className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                          Blueprint slot
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 text-[19px] font-medium leading-[1.3] text-[var(--ink-primary)]">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-6 text-[var(--ink-secondary)]">
                      {study.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {study.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/work/${study.slug}/`}
                    className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
                  >
                    <span>Read architecture breakdown</span>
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

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-card)] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5">
              <p className="font-mono text-[12px] text-[var(--accent)]">
                04 · Practical guides
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em]">
                How search visibility and lead automation actually work together
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
                Short field notes written for business owners and agency operators—no
                filler blog fluff.
              </p>
              <Link
                href="/insights/"
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
              >
                <span>Read all guides</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>

            <Reveal className="min-w-0 lg:col-span-7" delayMs={50}>
              <div className="divide-y divide-[var(--border-hairline)] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-page)]">
                {insights.map((article) => (
                  <article key={article.slug} className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-4 font-mono text-[12px] text-[var(--ink-muted)]">
                      <span>{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2 text-[18px] font-medium leading-[1.3] text-[var(--ink-primary)]">
                      <Link
                        href={`/insights/${article.slug}/`}
                        className="studio-transition hover:text-[var(--accent)]"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[14px] leading-6 text-[var(--ink-secondary)]">
                      {article.summary}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)]/85 py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] text-[var(--accent)]">
                05 · Frequently asked questions
              </p>
              <h2 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[34px]">
                Common questions on local SEO, timelines, and WhatsApp automation
              </h2>
            </div>
            <Link
              href="/faq/"
              className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink-secondary)] studio-transition hover:text-[var(--ink-primary)]"
            >
              <span>View all 10 FAQs</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          <Reveal className="mt-10">
            <FaqSection items={featuredFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
