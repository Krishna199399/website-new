import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DirectAnswerCardProps {
  label?: string;
  text: string;
  href?: string;
  linkLabel?: string;
}

/** Renders a front-loaded, self-contained summary box for readers and answer engines. */
export function DirectAnswerCard({
  label = "Direct answer",
  text,
  href,
  linkLabel,
}: DirectAnswerCardProps) {
  return (
    <div className="mt-6 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[12px] text-[var(--ink-muted)]">{label}</p>
        {href && linkLabel ? (
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
          >
            <span>{linkLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        ) : null}
      </div>
      <p className="mt-2 text-[15px] leading-7 text-[var(--ink-primary)]">{text}</p>
    </div>
  );
}
