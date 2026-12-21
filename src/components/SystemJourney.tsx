"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MotionReveal, SplitText, STUDIO_EASE } from "@/components/motion";
import { DrawMotif, type StudioMotifName } from "@/components/StudioMotifs";

interface JourneyStage {
  id: string;
  tag: string;
  title: string;
  text: string;
  outcome: string;
  href: string;
  cta: string;
  motifs: Array<{
    name: StudioMotifName;
    x: string;
    y: string;
    size: number;
    fill?: string;
  }>;
}

const STAGES: JourneyStage[] = [
  {
    id: "audit",
    tag: "Stage 01 · Discovery & search intent",
    title: "Map winnable buyer searches before writing code",
    text: "Instead of chasing impossible global keywords, I map exact city, agency, or product queries your prospects search right before calling or messaging.",
    outcome: "Clear URL & keyword blueprint built around buyer intent",
    href: "/tools/growth-audit/",
    cta: "Run the 60-sec audit",
    motifs: [
      { name: "searchLens", x: "14%", y: "18%", size: 128, fill: "rgba(185,56,21,0.08)" },
      { name: "analyticsLine", x: "52%", y: "44%", size: 112 },
    ],
  },
  {
    id: "build",
    tag: "Stage 02 · Fullstack web engineering",
    title: "Ship a fast Next.js interface with frictionless intake",
    text: "Pages load cleanly on mobile data with clear service positioning, interactive calculators or demos, and direct WhatsApp and email conversion paths.",
    outcome: "Sub-second navigation & accessible mobile conversion flows",
    href: "/services/fullstack-apps/",
    cta: "See fullstack scope",
    motifs: [
      { name: "codeWindow", x: "12%", y: "22%", size: 136, fill: "rgba(185,56,21,0.08)" },
      { name: "speedGauge", x: "54%", y: "16%", size: 108 },
    ],
  },
  {
    id: "rank",
    tag: "Stage 03 · Technical SEO & Schema.org",
    title: "Structure every service and product for Google & AI answers",
    text: "Dedicated landing pages, dynamic sitemaps, consistent local NAP signals, and server-rendered JSON-LD help Google and answer engines cite your business accurately.",
    outcome: "Valid structured data & crawl-clean page hierarchy",
    href: "/services/local-technical-seo/",
    cta: "Explore SEO architecture",
    motifs: [
      { name: "schemaGraph", x: "16%", y: "18%", size: 130, fill: "rgba(185,56,21,0.08)" },
      { name: "storefront", x: "54%", y: "42%", size: 112 },
    ],
  },
  {
    id: "automate",
    tag: "Stage 04 · WhatsApp & email automation",
    title: "Qualify inquiries and recover dropped leads automatically",
    text: "Connect form submissions, cart events, and inquiries to guarded WhatsApp and email workflows so prospects receive helpful answers in seconds.",
    outcome: "Faster response times without manual spreadsheet chasing",
    href: "/services/ai-automation/",
    cta: "View automation systems",
    motifs: [
      { name: "workflowNodes", x: "12%", y: "20%", size: 130, fill: "rgba(185,56,21,0.08)" },
      { name: "chatBubble", x: "54%", y: "44%", size: 112 },
    ],
  },
];

export function SystemJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = STAGES[activeIndex];
  const progress = (activeIndex + 1) / STAGES.length;

  return (
    <section className="border-y border-[var(--border-hairline)] bg-[var(--bg-card)]/90 py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <MotionReveal>
            <p className="font-mono text-[12px] text-[var(--accent)]">
              End-to-end delivery flow
            </p>
          </MotionReveal>
          <h2 className="mt-2 text-[28px] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[38px]">
            <SplitText text="Four stages." />{" "}
            <SplitText
              text="One compounding pipeline."
              className="serif-accent"
              delay={0.18}
            />
          </h2>
          <MotionReveal delayMs={80}>
            <p className="mt-3 text-[15px] leading-6 text-[var(--ink-secondary)]">
              Select a stage to inspect how each engineering layer hands off to
              the next—from initial search click to qualified WhatsApp reply.
            </p>
          </MotionReveal>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-[36px] font-medium leading-none text-[var(--ink-primary)] tabular-nums sm:text-[40px]">
                0{activeIndex + 1}
              </span>
              <span className="text-[14px] text-[var(--ink-muted)] tabular-nums">
                / 0{STAGES.length}
              </span>
            </div>

            <div className="mt-4 lg:min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                >
                  <p className="font-mono text-[12px] text-[var(--accent)]">
                    {stage.tag}
                  </p>
                  <h3 className="mt-2 text-[24px] font-medium leading-[1.2] text-[var(--ink-primary)] sm:text-[28px]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-[var(--ink-secondary)]">
                    {stage.text}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
                    <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                      {stage.outcome}
                    </span>
                    <Link
                      href={stage.href}
                      className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                    >
                      <span>{stage.cta}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-studio)] group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative h-[220px] overflow-hidden rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-page)] sm:h-[320px]">
              {/* Concentric blueprint rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-[180px] w-[180px] rounded-full border border-[var(--border-hairline)] sm:h-[240px] sm:w-[240px]" />
                <div className="absolute h-[120px] w-[120px] rounded-full border border-dashed border-[var(--border-strong)] sm:h-[160px] sm:w-[160px]" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                  className="relative flex h-full w-full items-center justify-around gap-4 px-6 text-[var(--ink-primary)] sm:block sm:px-0"
                >
                  {stage.motifs.map((motif, mIdx) => (
                    <div
                      key={`${stage.id}-${motif.name}`}
                      style={
                        {
                          "--mx-pos": motif.x,
                          "--my-pos": motif.y,
                        } as React.CSSProperties
                      }
                      className="sm:absolute sm:left-[var(--mx-pos)] sm:top-[var(--my-pos)]"
                    >
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 4.5 + mIdx,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <DrawMotif
                          name={motif.name}
                          size={motif.size}
                          className="h-24 w-24 sm:h-auto sm:w-auto"
                          delay={mIdx * 0.14}
                          duration={1.1}
                          strokeWidth={1.15}
                          fill={motif.fill}
                          once={false}
                        />
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Interactive Progress Rail */}
        <div className="mt-10">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
            <motion.div
              className="h-full w-full origin-left bg-[var(--accent)]"
              animate={{ scaleX: progress }}
              transition={{ duration: 0.45, ease: STUDIO_EASE }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Delivery stages"
            className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {STAGES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const isDoneOrCurrent = idx <= activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`studio-btn flex min-h-[44px] items-center gap-2.5 rounded-[10px] border px-3.5 py-2.5 text-left ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--bg-page)] text-[var(--ink-primary)]"
                      : "border-[var(--border-hairline)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      isDoneOrCurrent
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--border-strong)]"
                    }`}
                  />
                  <span className="truncate font-mono text-[12px] font-medium">
                    0{idx + 1} · {item.id.charAt(0).toUpperCase() + item.id.slice(1)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
