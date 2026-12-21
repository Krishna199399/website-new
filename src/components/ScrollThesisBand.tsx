"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { MotionReveal, SplitText } from "@/components/motion";
import { Motif } from "@/components/StudioMotifs";

const THESIS_TEXT =
  "Most local and e-commerce sites fail to bring leads not from lack of effort, but because design, search visibility, and WhatsApp follow-up were built separately instead of as one connected loop.";

const PILLARS = [
  {
    index: "01",
    title: "Fast, crawlable code",
    text: "Clean Next.js pages engineered for mobile speed, clear conversion paths, and reliable tracking instead of bloated templates.",
  },
  {
    index: "02",
    title: "Buyer-intent search",
    text: "Dedicated local city, service, and product pages backed by structured Schema.org JSON-LD so high-intent buyers find you first.",
  },
  {
    index: "03",
    title: "Instant lead handoff",
    text: "Every inquiry formats automatically for WhatsApp and email so warm prospects never wait hours for a reply.",
  },
];

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.58, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "end 48%"],
  });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="text-[22px] leading-[1.45] tracking-[-0.015em] text-[#f7f4ee] sm:text-[26px]"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <Word
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[idx / words.length, (idx + 1) / words.length]}
          />
        ))}
      </span>
    </p>
  );
}

export function ScrollThesisBand() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-ink)] py-16 text-[#f7f4ee] sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden text-[#f7f4ee]/5"
      >
        <Motif
          name="codeWindow"
          size={170}
          strokeWidth={0.8}
          className="absolute -left-6 top-10 -rotate-12"
        />
        <Motif
          name="searchLens"
          size={140}
          strokeWidth={0.8}
          className="absolute right-8 top-6 rotate-12"
        />
        <Motif
          name="workflowNodes"
          size={150}
          strokeWidth={0.8}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <MotionReveal>
              <p className="font-mono text-[12px] text-[#e78a6c]">
                Why isolated websites stall
              </p>
            </MotionReveal>
            <h2 className="mt-3 text-[32px] font-medium leading-[1.08] tracking-[-0.025em] text-[#f7f4ee] sm:text-[42px]">
              <SplitText text="Not just another website." />{" "}
              <SplitText
                text="A connected lead engine."
                className="font-serif italic font-normal text-[#e78a6c]"
                delay={0.22}
              />
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <ScrollWords text={THESIS_TEXT} />
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/12 pt-10 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.index} delayMs={idx * 70}>
              <div className="space-y-2.5">
                <p className="font-mono text-[12px] text-[#e78a6c]">
                  {pillar.index}
                </p>
                <h3 className="text-[19px] font-medium text-[#f7f4ee]">
                  {pillar.title}
                </h3>
                <p className="text-[14px] leading-6 text-[#c7bfb4]">
                  {pillar.text}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
