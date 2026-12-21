"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageSquare, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  evaluateGrowthAudit,
  type AuditInput,
  type LoadStatus,
  type ResponseSpeed,
  type VisibilityStatus,
} from "@/lib/audit";
import { buildMailtoUrl, buildWhatsAppUrl, type ClientSegment } from "@/lib/contact";
import { trackConversionEvent } from "@/lib/analytics";

const INITIAL_INPUT: AuditInput = {
  segment: "local",
  websiteUrl: "",
  pageLoadFeeling: "average",
  googleVisibility: "page2plus",
  leadResponseTime: "hours",
  monthlyInquiries: 20,
  manualHoursPerWeek: 8,
};

function ScoreBar({ label, score }: { label: string; score: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-[13px]">
        <span className="text-[var(--ink-secondary)]">{label}</span>
        <span className="font-mono tabular-nums text-[var(--ink-primary)]">
          {score}/100
        </span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-raised)]">
        <div
          className="h-full w-full origin-left rounded-full bg-[var(--accent)] transition-transform duration-300 ease-[var(--ease-studio)]"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, score / 100))})` }}
        />
      </div>
    </div>
  );
}

export function GrowthAuditTool() {
  const [input, setInput] = useState<AuditInput>(INITIAL_INPUT);

  const result = useMemo(() => evaluateGrowthAudit(input), [input]);

  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, result.whatsappBrief);
  const mailUrl = buildMailtoUrl(
    siteConfig.contactEmail,
    `Growth Audit (${result.overallScore}/100) — ${input.segment}`,
    result.whatsappBrief
  );
  const contactHref = `/contact/?segment=${input.segment}&brief=${encodeURIComponent(
    result.whatsappBrief
  )}`;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="min-w-0 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-8 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
          <h2 className="text-[20px] font-medium text-[var(--ink-primary)]">
            Your current setup
          </h2>
          <button
            type="button"
            onClick={() => setInput(INITIAL_INPUT)}
            className="inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-muted)] studio-transition hover:text-[var(--ink-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Reset</span>
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <label className="block text-[14px] font-medium text-[var(--ink-primary)]">
              1. Business type
            </label>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {(
                [
                  { id: "local", label: "Local business" },
                  { id: "agency", label: "Digital agency" },
                  { id: "ecommerce", label: "E-commerce store" },
                ] as Array<{ id: ClientSegment; label: string }>
              ).map((option) => {
                const selected = input.segment === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      setInput((prev) => ({ ...prev, segment: option.id }))
                    }
                    className={`h-11 rounded-[8px] border px-3 text-[14px] font-medium studio-transition ${
                      selected
                        ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-card)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="audit-website"
              className="block text-[14px] font-medium text-[var(--ink-primary)]"
            >
              2. Website URL (optional)
            </label>
            <input
              id="audit-website"
              type="text"
              placeholder="yourbusiness.com"
              value={input.websiteUrl ?? ""}
              onChange={(e) =>
                setInput((prev) => ({ ...prev, websiteUrl: e.target.value }))
              }
              className="mt-2 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="audit-speed"
                className="block text-[14px] font-medium text-[var(--ink-primary)]"
              >
                3. Mobile site speed & conversion
              </label>
              <select
                id="audit-speed"
                value={input.pageLoadFeeling}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    pageLoadFeeling: e.target.value as LoadStatus,
                  }))
                }
                className="mt-2 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--ink-primary)]"
              >
                <option value="fast">Fast and converts well</option>
                <option value="average">Okay, but feels generic</option>
                <option value="slow">Slow on mobile or outdated</option>
                <option value="none">No website yet</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="audit-seo"
                className="block text-[14px] font-medium text-[var(--ink-primary)]"
              >
                4. Google search visibility
              </label>
              <select
                id="audit-seo"
                value={input.googleVisibility}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    googleVisibility: e.target.value as VisibilityStatus,
                  }))
                }
                className="mt-2 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--ink-primary)]"
              >
                <option value="page1">Top 5 for core buyer keywords</option>
                <option value="page2plus">Page 2+ or only brand name</option>
                <option value="invisible">Rarely shows up on Google</option>
                <option value="unsure">Not sure / never tracked</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="audit-response"
              className="block text-[14px] font-medium text-[var(--ink-primary)]"
            >
              5. How fast do you reply to new WhatsApp or email leads
            </label>
            <select
              id="audit-response"
              value={input.leadResponseTime}
              onChange={(e) =>
                setInput((prev) => ({
                  ...prev,
                  leadResponseTime: e.target.value as ResponseSpeed,
                }))
              }
              className="mt-2 h-11 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-[14px] text-[var(--ink-primary)]"
            >
              <option value="under5m">Automated reply under 5 minutes</option>
              <option value="hours">Manually within a few hours</option>
              <option value="nextday">Next day or whenever free</option>
              <option value="manual">Manual copy-paste / missed leads happen</option>
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="audit-inquiries"
                className="flex items-baseline justify-between text-[14px] font-medium text-[var(--ink-primary)]"
              >
                <span>6. Monthly inquiries</span>
                <span className="font-mono tabular-nums text-[var(--accent)]">
                  {input.monthlyInquiries}
                </span>
              </label>
              <input
                id="audit-inquiries"
                type="range"
                min={0}
                max={250}
                step={5}
                value={input.monthlyInquiries}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    monthlyInquiries: Number(e.target.value),
                  }))
                }
                className="mt-3 w-full accent-[var(--accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="audit-hours"
                className="flex items-baseline justify-between text-[14px] font-medium text-[var(--ink-primary)]"
              >
                <span>7. Manual admin hrs / week</span>
                <span className="font-mono tabular-nums text-[var(--accent)]">
                  {input.manualHoursPerWeek} hrs
                </span>
              </label>
              <input
                id="audit-hours"
                type="range"
                min={0}
                max={40}
                step={1}
                value={input.manualHoursPerWeek}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    manualHoursPerWeek: Number(e.target.value),
                  }))
                }
                className="mt-3 w-full accent-[var(--accent)]"
              />
            </div>
          </div>
        </div>
      </div>

      <aside className="flex min-w-0 flex-col justify-between rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-8 lg:col-span-5">
        <div>
          <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-4">
            <div>
              <p className="font-mono text-[12px] text-[var(--ink-muted)]">
                Readiness score
              </p>
              <p className="mt-1 text-[36px] font-medium leading-none tabular-nums text-[var(--ink-primary)]">
                {result.overallScore}
                <span className="text-[18px] text-[var(--ink-muted)]">/100</span>
              </p>
            </div>
            <span
              key={result.bandLabel}
              className="studio-tab-panel rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-raised)] px-2.5 py-1 font-mono text-[12px] text-[var(--ink-primary)]"
            >
              {result.bandLabel}
            </span>
          </div>

          <div className="mt-5 space-y-3.5">
            <ScoreBar label="Web foundation" score={result.pillars.webFoundation} />
            <ScoreBar label="Search & GEO" score={result.pillars.searchAndGeo} />
            <ScoreBar label="AI automation" score={result.pillars.aiAutomation} />
          </div>

          <div className="mt-5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4">
            <p className="font-mono text-[12px] text-[var(--ink-muted)]">
              Estimated reclaimable admin time
            </p>
            <p className="mt-1 text-[22px] font-medium tabular-nums text-[var(--ink-primary)]">
              ~{result.estimatedHoursReclaimedPerMonth} hrs / month
            </p>
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              Estimate assumes ~60% of repetitive follow-up and reporting hours can
              be automated.
            </p>
          </div>

          <div className="mt-6">
            <p className="font-mono text-[12px] text-[var(--accent)]">
              Ordered engineering priorities
            </p>
            <ol className="mt-3 space-y-3">
              {result.topPriorities.map((priority, idx) => (
                <li
                  key={priority.title}
                  className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5"
                >
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    0{idx + 1} · {priority.pillar}
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[var(--ink-primary)]">
                    {priority.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-5 text-[var(--ink-secondary)]">
                    {priority.action}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-5">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent({
                event: "growth_audit_complete",
                path: "/tools/growth-audit/",
                label: `whatsapp:${input.segment}:${result.overallScore}`,
              })
            }
            className="studio-btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--ink-primary)] px-4 text-[14px] font-medium text-[var(--bg-card)] hover:bg-[#322c24]"
          >
            <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
            <span>Send this score via WhatsApp</span>
          </a>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={mailUrl}
              onClick={() =>
                trackConversionEvent({
                  event: "growth_audit_complete",
                  path: "/tools/growth-audit/",
                  label: `email:${input.segment}:${result.overallScore}`,
                })
              }
              className="studio-btn inline-flex h-11 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-raised)] px-3 text-[13px] font-medium text-[var(--ink-primary)] hover:bg-[#e7dfd3]"
            >
              <Mail className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />
              <span>Email summary</span>
            </a>
            <Link
              href={contactHref}
              onClick={() =>
                trackConversionEvent({
                  event: "growth_audit_complete",
                  path: "/tools/growth-audit/",
                  label: `brief:${input.segment}:${result.overallScore}`,
                })
              }
              className="studio-btn inline-flex h-11 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px] font-medium text-[var(--accent)] hover:bg-[var(--bg-raised)]"
            >
              <span>Edit & submit</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
