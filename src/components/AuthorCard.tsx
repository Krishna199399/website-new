import Link from "next/link";
import { ArrowRight, Code2, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Displays E-E-A-T authorship, local Belagavi identity, and direct verification links.
 */
export function AuthorCard({
  contextNote = "Written from direct implementation experience across Next.js builds, search audits, and WhatsApp automation workflows.",
}: {
  contextNote?: string;
}) {
  const githubUrl = siteConfig.sameAs.find((url) => url.includes("github.com"));

  return (
    <aside
      aria-label="Author and engineering credentials"
      className="mt-10 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] border-b-2 border-[var(--accent)] bg-[var(--ink-primary)] font-mono text-[13px] font-medium text-[var(--bg-card)]"
          >
            01
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wide text-[var(--accent)]">
              Direct engineering author
            </p>
            <h2 className="mt-0.5 text-[17px] font-medium text-[var(--ink-primary)]">
              {siteConfig.ownerName} · {siteConfig.brandName}
            </h2>
            <p className="text-[13px] text-[var(--ink-muted)]">
              {siteConfig.roleTitle} · {siteConfig.city}, {siteConfig.region}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium">
          <Link
            href="/about/"
            className="inline-flex items-center gap-1.5 text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
          >
            <span>About & process</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--ink-primary)]"
            >
              <Code2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>GitHub</span>
            </a>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-[14px] leading-6 text-[var(--ink-secondary)]">
        {contextNote}
      </p>

      <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[12px] text-[var(--ink-muted)]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--positive)]" strokeWidth={1.5} />
        <span>No client brand leaks — agency production work stays strictly NDA-anonymized</span>
      </div>
    </aside>
  );
}
