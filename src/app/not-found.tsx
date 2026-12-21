import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-[12px] text-[var(--accent)]">404</p>
        <h1 className="mt-3 text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink-primary)]">
          Page not found
        </h1>
        <p className="mt-3 text-[16px] leading-6 text-[var(--ink-secondary)]">
          The route you requested does not exist or moved. Return home or run
          the 60-second Growth Audit.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-5 text-[14px] font-medium text-[var(--bg-card)] studio-transition hover:bg-[#322c24]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Back to homepage</span>
          </Link>
          <Link
            href="/tools/growth-audit/"
            className="inline-flex h-11 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 text-[14px] font-medium text-[var(--ink-primary)] studio-transition hover:bg-[var(--bg-raised)]"
          >
            Run growth audit
          </Link>
        </div>
      </div>
    </section>
  );
}
