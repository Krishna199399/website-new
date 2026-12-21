import Image from "next/image";

const SIZE_MAP = {
  sm: { px: 28, boxClass: "h-7 w-7 rounded-[6px] p-0.5" },
  lg: { px: 44, boxClass: "h-11 w-11 rounded-[8px] p-1" },
} as const;

/**
 * Renders the square brand emblem from /public/brand-logo.png cleanly next to brand text.
 */
export function BrandMark({ size = "sm" }: { size?: keyof typeof SIZE_MAP }) {
  const { px, boxClass } = SIZE_MAP[size];

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[var(--border-hairline)] bg-white shadow-[0_1px_2px_rgba(31,27,22,0.06)] ${boxClass}`}
    >
      <Image
        src="/brand-logo.png"
        alt=""
        width={px}
        height={px}
        priority={size === "sm"}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
