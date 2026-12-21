import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, Mail, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { buildAboutPageJsonLd, buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { SplitText } from "@/components/motion";

export const metadata: Metadata = {
  title: `About ${siteConfig.ownerName} — Solo Fullstack Developer, SEO & AI Engineer`,
  description: `Work directly with ${siteConfig.ownerName} in ${siteConfig.city}, ${siteConfig.region} on fast Next.js web applications, buyer-intent local & e-commerce SEO, and WhatsApp lead automation.`,
  alternates: {
    canonical: "/about/",
  },
};

const CORE_PRINCIPLES = [
  {
    title: "Direct solo execution (no handoffs to juniors)",
    detail:
      "You talk directly with the engineer writing the Next.js components, Schema.org JSON-LD, and WhatsApp webhook workflows—never passed off after a sales call.",
  },
  {
    title: "Full code, domain, and Search Console ownership",
    detail:
      "Every domain, Git repository, hosting account, and Search Console property stays in your name with zero proprietary CMS or template lock-in.",
  },
  {
    title: "Strict NDA confidentiality for agency partners",
    detail:
      "Agency and subcontracted production work stays anonymous by default—case studies show architecture and engineering decisions without exposing partner or client brands.",
  },
  {
    title: "Measured SEO fundamentals over buzzwords",
    detail:
      "No guaranteed-ranking claims or spam backlinks. Pages ship with clean SSR HTML, valid structured data, clear direct answers, and Search Console iteration.",
  },
];

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ]);
  const profileJsonLd = buildAboutPageJsonLd();
  const githubUrl = siteConfig.sameAs.find((url) => url.includes("github.com"));

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hi ${siteConfig.ownerName} — I read your background page and would like to discuss a project.`
  );
  const mailUrl = buildMailtoUrl(
    siteConfig.contactEmail,
    `Introduction & project inquiry — ${siteConfig.brandName}`,
    `Hi ${siteConfig.ownerName},\n\nI'd like to discuss a website, SEO, or automation project.\n`
  );

  return (
    <>
      <JsonLd id="about-breadcrumb" data={breadcrumb} />
      <JsonLd id="about-profile" data={profileJsonLd} />

      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[12px] text-[var(--accent)]">
            About · {siteConfig.brandName}
          </p>
          <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[44px]">
            <SplitText text={`Hi, I'm ${siteConfig.ownerName} —`} immediate />{" "}
            <SplitText
              text="solo fullstack, SEO & AI builder"
              className="serif-accent"
              immediate
              delay={0.14}
            />
          </h1>

          <div className="mt-6 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
            <p className="font-mono text-[12px] text-[var(--ink-muted)]">
              Direct summary
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[var(--ink-primary)]">
              I operate {siteConfig.brandName} independently from{" "}
              {siteConfig.city}, {siteConfig.region}, partnering with local
              businesses, digital agencies, and e-commerce stores. Instead of
              splitting design, technical SEO, and lead automation across three
              disconnected vendors, I engineer them as one measurable system.
            </p>
          </div>

          <section className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
              <h2 className="text-[18px] font-medium text-[var(--ink-primary)]">
                Verified identity & channels
              </h2>
              <dl className="mt-4 space-y-3 text-[14px] text-[var(--ink-secondary)]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
                  <div>
                    <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Location</dt>
                    <dd>
                      {siteConfig.city}, {siteConfig.region}, India (working locally & remotely)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
                  <div>
                    <dt className="font-mono text-[11px] text-[var(--ink-muted)]">WhatsApp / Call</dt>
                    <dd>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--ink-primary)]"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Email</dt>
                    <dd>
                      <a
                        href={mailUrl}
                        className="break-all underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--ink-primary)]"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </dd>
                  </div>
                </div>
                {githubUrl ? (
                  <div className="flex items-start gap-2.5">
                    <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} />
                    <div>
                      <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Code repository</dt>
                      <dd>
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--ink-primary)]"
                        >
                          github.com/Krishna199399
                        </a>
                      </dd>
                    </div>
                  </div>
                ) : null}
              </dl>
            </div>

            <div className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
              <h2 className="text-[18px] font-medium text-[var(--ink-primary)]">
                Production engineering stack
              </h2>
              <p className="mt-2 text-[14px] leading-6 text-[var(--ink-secondary)]">
                Focused tools picked for speed, crawlability, payment
                reliability in India, and clean maintenance:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "PostgreSQL / Supabase",
                  "Payload CMS",
                  "Razorpay",
                  "Meta WhatsApp Cloud",
                  "Schema.org JSON-LD",
                  "Search Console",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[12px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-[22px] font-medium text-[var(--ink-primary)]">
              How every engagement runs
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {CORE_PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--positive)]"
                      strokeWidth={1.5}
                    />
                    <h3 className="text-[16px] font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[14px] leading-6 text-[var(--ink-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 flex flex-wrap gap-4 border-t border-[var(--border-hairline)] pt-6 text-[14px] font-medium">
            <Link
              href="/web-developer-seo-belagavi/"
              className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              <span>Belagavi local SEO hub</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="/pricing/"
              className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[var(--accent)]"
            >
              <span>Scope & pricing structure</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="/work/"
              className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[var(--accent)]"
            >
              <span>Anonymized architecture case studies</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </section>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
