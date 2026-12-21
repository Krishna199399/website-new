"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Code2, Search, Workflow } from "lucide-react";
import { STUDIO_EASE } from "@/components/motion";
import { DrawMotif, type StudioMotifName } from "@/components/StudioMotifs";

interface StageSpec {
  id: "build" | "rank" | "automate";
  index: string;
  label: string;
  motif: StudioMotifName;
  route: string;
  headline: string;
  targetAudience: string;
  outputs: Array<{ label: string; detail: string }>;
  handoffLine: string;
}

const STAGES: StageSpec[] = [
  {
    id: "build",
    index: "01",
    label: "Build",
    motif: "codeWindow",
    route: "/services/fullstack-apps/",
    headline: "Conversion-ready Next.js site or web app",
    targetAudience: "Local storefronts, agency client sites, e-commerce catalogs",
    outputs: [
      { label: "Architecture", detail: "SSR pages, semantic HTML, mobile-first layout" },
      { label: "Conversion path", detail: "Direct WhatsApp intake & validated email brief" },
      { label: "Interactive tool", detail: "Custom audit or price estimator on your domain" },
    ],
    handoffLine: "Visitor completes scope check -> pre-filled WhatsApp or email ready",
  },
  {
    id: "rank",
    index: "02",
    label: "Rank",
    motif: "searchLens",
    route: "/services/local-technical-seo/",
    headline: "Local, technical & e-commerce search structure",
    targetAudience: "High-intent city searches, agency retainers, product collections",
    outputs: [
      { label: "Search intent", detail: "Dedicated pages per core service, city, or category" },
      { label: "Structured data", detail: "LocalBusiness, Service, Product & Article JSON-LD" },
      { label: "Crawl hygiene", detail: "Dynamic sitemap.xml, canonicals & Search Console loop" },
    ],
    handoffLine: "Google & AI answer engines extract clear service + city signals",
  },
  {
    id: "automate",
    index: "03",
    label: "Automate",
    motif: "workflowNodes",
    route: "/services/ai-automation/",
    headline: "Instant WhatsApp & email lead qualification",
    targetAudience: "Teams losing leads to slow callbacks or manual spreadsheet tracking",
    outputs: [
      { label: "Speed to lead", detail: "Immediate WhatsApp confirmation & brief formatting" },
      { label: "AI guardrails", detail: "Bounded triage using your approved service rules" },
      { label: "Operations sync", detail: "Webhook dispatch to email, Sheets, or CRM" },
    ],
    handoffLine: "Inquiry qualified and routed to your inbox or WhatsApp in seconds",
  },
];

function StageIcon({ id, active }: { id: StageSpec["id"]; active: boolean }) {
  const color = active ? "text-[var(--accent)]" : "text-[var(--ink-muted)]";
  if (id === "build") return <Code2 className={`h-4 w-4 ${color}`} strokeWidth={1.5} />;
  if (id === "rank") return <Search className={`h-4 w-4 ${color}`} strokeWidth={1.5} />;
  return <Workflow className={`h-4 w-4 ${color}`} strokeWidth={1.5} />;
}

export function HeroStackPreview() {
  const [activeId, setActiveId] = useState<StageSpec["id"]>("build");
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <div className="min-w-0 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 shadow-[0_8px_24px_rgba(31,27,22,0.05)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex items-center gap-2 text-[13px] text-[var(--ink-secondary)]">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[var(--positive)]"
          />
          <span className="font-mono text-[12px]">System blueprint</span>
        </div>
        <span className="font-mono text-[12px] text-[var(--ink-muted)]">
          3-layer lead loop
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Three-layer growth architecture"
        className="mt-4 grid grid-cols-3 gap-1 rounded-[10px] bg-[var(--bg-raised)] p-1 sm:gap-2"
      >
        {STAGES.map((stage) => {
          const isActive = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(stage.id)}
              className={`studio-btn flex h-10 min-w-0 items-center justify-center gap-1.5 rounded-[8px] px-1.5 text-[12px] font-medium sm:h-9 sm:gap-2 sm:px-3 sm:text-[13px] ${
                isActive
                  ? "bg-[var(--bg-card)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <StageIcon id={stage.id} active={isActive} />
              <span className="truncate">{stage.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: STUDIO_EASE }}
          className="mt-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[12px] text-[var(--accent)]">
                Layer {activeStage.index}
              </p>
              <p className="mt-0.5 text-[12px] leading-5 text-[var(--ink-muted)]">
                {activeStage.targetAudience}
              </p>
            </div>
            <div className="shrink-0 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-2 text-[var(--ink-primary)]">
              <DrawMotif
                name={activeStage.motif}
                size={36}
                duration={0.9}
                strokeWidth={1.35}
                once={false}
              />
            </div>
          </div>

          <h2 className="mt-3 text-[20px] font-medium leading-[1.25] text-[var(--ink-primary)]">
            {activeStage.headline}
          </h2>

          <dl className="mt-4 divide-y divide-[var(--border-hairline)] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-page)]">
            {activeStage.outputs.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-3"
              >
                <dt className="font-mono text-[12px] text-[var(--ink-muted)] sm:col-span-4">
                  {item.label}
                </dt>
                <dd className="text-[14px] text-[var(--ink-primary)] sm:col-span-8">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-col gap-3 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-raised)]/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[12px] text-[var(--ink-secondary)]">
              {activeStage.handoffLine}
            </p>
            <Link
              href={activeStage.route}
              className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-[var(--accent)] studio-transition hover:text-[var(--accent-hover)]"
            >
              <span>Inspect layer</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
