"use client";

import { Fragment, useRef, type ReactNode } from "react";
import { motion, useSpring, type HTMLMotionProps } from "motion/react";

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

interface MotionRevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delayMs?: 0 | 50 | 100 | 150 | number;
  y?: number;
  className?: string;
}

export function MotionReveal({
  children,
  delayMs = 0,
  y = 22,
  className,
  ...rest
}: MotionRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.72, delay: delayMs / 1000, ease: STUDIO_EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: SplitTextProps) {
  const words = text.split(" ");

  return (
    <motion.span
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -6% 0px" } })}
      transition={{ delayChildren: delay, staggerChildren: stagger }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, idx) => (
        <Fragment key={`${word}-${idx}`}>
          <span className="word-mask" aria-hidden="true">
            <motion.span
              className="word-inner"
              variants={{
                hidden: { y: "108%" },
                show: {
                  y: "0%",
                  transition: { duration: 0.72, ease: STUDIO_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}

interface MagneticProps extends Omit<HTMLMotionProps<"a">, "children"> {
  children: ReactNode;
  href: string;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  href,
  className,
  strength = 0.22,
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(0, { stiffness: 240, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 240, damping: 18, mass: 0.4 });

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      style={{ x, y }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * strength);
        y.set((event.clientY - rect.top - rect.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
