"use client";

import { useEffect, type CSSProperties } from "react";
import { motion } from "motion/react";

/* Hand-crafted 64x64 technical stroke motifs for fullstack, SEO & AI automation */

const nodeOrbit = (() => {
  const spokes = Array.from({ length: 6 }, (_, idx) => {
    const angle = (idx * Math.PI) / 3;
    return `M32 32L${(32 + 17 * Math.cos(angle)).toFixed(1)} ${(32 + 17 * Math.sin(angle)).toFixed(1)}`;
  });
  return [
    "M32 10a22 22 0 1 0 0.01 0",
    "M32 27a5 5 0 1 0 0.01 0",
    ...spokes,
  ];
})();

export const STUDIO_MOTIFS = {
  codeWindow: [
    "M8 14h48v36H8z",
    "M8 23h48",
    "M25 32l-6 6 6 6",
    "M39 32l6 6-6 6",
    "M34 30l-4 16",
  ],
  searchLens: [
    "M27 12a15 15 0 1 0 0.01 0",
    "M38 38l14 14",
    "M21 27h12",
    "M27 21v12",
  ],
  workflowNodes: [
    "M12 16h14v12H12z",
    "M38 36h14v12H38z",
    "M38 14h14v10H38z",
    "M26 22h12",
    "M26 22c6 0 6 20 12 20",
  ],
  schemaGraph: [
    "M10 14h16v10H10z",
    "M38 14h16v10H38z",
    "M24 40h16v10H24z",
    "M18 24v10l6 6",
    "M46 24v10l-6 6",
  ],
  speedGauge: [
    "M12 44a22 22 0 0 1 40 0",
    "M32 44l10-14",
    "M29 44a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
    "M14 52h36",
  ],
  chatBubble: [
    "M12 14h40v28H26l-10 8v-8H12z",
    "M22 24h20",
    "M22 32h14",
  ],
  storefront: [
    "M10 24h44v28H10z",
    "M8 24l4-10h40l4 10",
    "M25 52V36h14v16",
    "M16 32h6",
  ],
  analyticsLine: [
    "M10 50V14",
    "M10 50h44",
    "M16 42l10-10 9 6 13-16",
    "M42 22h6v6",
  ],
  nodeOrbit,
} as const;

export type StudioMotifName = keyof typeof STUDIO_MOTIFS;

export function Motif({
  name,
  size = 48,
  className,
  strokeWidth = 1.4,
  style,
}: {
  name: StudioMotifName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      {STUDIO_MOTIFS[name].map((pathD, idx) => (
        <path key={idx} d={pathD} />
      ))}
    </svg>
  );
}

export function DrawMotif({
  name,
  size = 48,
  className,
  delay = 0,
  duration = 1.25,
  strokeWidth = 1.4,
  once = true,
  fill,
}: {
  name: StudioMotifName;
  size?: number;
  className?: string;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  once?: boolean;
  fill?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {STUDIO_MOTIFS[name].map((pathD, idx) => (
        <motion.path
          key={idx}
          d={pathD}
          initial={{ pathLength: 0, opacity: 0, fill: "rgba(0,0,0,0)" }}
          whileInView={{
            pathLength: 1,
            opacity: 1,
            fill: idx === 0 && fill ? fill : "rgba(0,0,0,0)",
          }}
          viewport={{ once }}
          transition={{
            pathLength: {
              duration,
              delay: delay + idx * 0.1,
              ease: [0.65, 0, 0.35, 1],
            },
            opacity: { duration: 0.2, delay: delay + idx * 0.1 },
            fill: { duration: 0.65, delay: delay + duration * 0.75 },
          }}
        />
      ))}
    </svg>
  );
}

const BLUEPRINT_TILE: Array<{
  n: StudioMotifName;
  x: number;
  y: number;
  r: number;
  s: number;
}> = [
  { n: "codeWindow", x: 28, y: 26, r: -10, s: 56 },
  { n: "searchLens", x: 204, y: 36, r: 12, s: 48 },
  { n: "workflowNodes", x: 374, y: 24, r: -6, s: 52 },
  { n: "schemaGraph", x: 112, y: 158, r: 8, s: 46 },
  { n: "speedGauge", x: 286, y: 162, r: -8, s: 50 },
  { n: "chatBubble", x: 438, y: 148, r: 14, s: 44 },
  { n: "storefront", x: 26, y: 286, r: 6, s: 48 },
  { n: "analyticsLine", x: 184, y: 312, r: -10, s: 48 },
  { n: "nodeOrbit", x: 358, y: 298, r: 0, s: 52 },
  { n: "codeWindow", x: 462, y: 332, r: 10, s: 42 },
  { n: "workflowNodes", x: 94, y: 430, r: -6, s: 44 },
  { n: "searchLens", x: 252, y: 442, r: 12, s: 46 },
  { n: "schemaGraph", x: 416, y: 452, r: -8, s: 44 },
];

function PatternSvg({ id }: { id: string }) {
  return (
    <svg width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern
          id={id}
          width="540"
          height="540"
          patternUnits="userSpaceOnUse"
        >
          {BLUEPRINT_TILE.map((item, idx) => (
            <g
              key={idx}
              transform={`translate(${item.x} ${item.y}) rotate(${item.r} ${item.s / 2} ${item.s / 2}) scale(${item.s / 64})`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.35 * (64 / item.s)}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {STUDIO_MOTIFS[item.n].map((d, j) => (
                <path key={j} d={d} />
              ))}
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function BlueprintPaper() {
  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    const root = document.documentElement;
    const onPointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${event.clientX}px`);
        root.style.setProperty("--my", `${event.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="blueprint-paper" aria-hidden="true">
      <div className="blueprint-paper-base">
        <PatternSvg id="bp-base" />
      </div>
      <div className="blueprint-paper-reveal">
        <PatternSvg id="bp-reveal" />
      </div>
    </div>
  );
}
