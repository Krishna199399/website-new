import Link from "next/link";
import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { Reveal } from "@/components/Reveal";

interface CtaBandProps {
  heading?: string;
  description?: string;
  whatsappContext?: string;
}

export function CtaBand({
  heading = "Ready to turn searches into WhatsApp and email leads",
  description = "Share your current website or bottleneck. You will get a direct engineering and SEO breakdown—no inflated retainers or vague decks.",
  whatsappContext = "Hi Krishna — I'd like a quick breakdown of how to improve my website, SEO, or lead automation.",
}: CtaBandProps) {
  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, whatsappContext);
  const mailUrl = buildMailtoUrl(
    siteConfig.contactEmail,
    `Project inquiry — ${siteConfig.brandName}`,
    whatsappContext
  );

  return (
    <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-[13px] text-[var(--ink-muted)]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--positive)]"
              />
              <span>{siteConfig.availabilityNote}</span>
            </div>
            <h2 className="mt-3 text-[26px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[32px]">
              {heading}
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-btn inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-5 text-[14px] font-medium text-[var(--bg-card)] hover:bg-[#322c24]"
            >
              <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={mailUrl}
              className="studio-btn inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-5 text-[14px] font-medium text-[var(--ink-primary)] hover:bg-[#e7dfd3]"
            >
              <Mail className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />
              <span>Send email</span>
            </a>
            <Link
              href="/tools/growth-audit/"
              className="group inline-flex h-11 items-center justify-center gap-1.5 px-3 text-[14px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
            >
              <span>Run free audit</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
