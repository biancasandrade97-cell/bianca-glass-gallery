import type { ReactNode } from "react";

import type { Tone } from "@/data/types";
import { cn } from "@/lib/utils";
import { clampRotation, toneFill } from "./tones";

const BURST = (() => {
  const pts: string[] = [];
  const spikes = 14;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 50 : 41;
    const a = (Math.PI * i) / spikes;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${pts.join(",")})`;
})();

const SIZES = { sm: "size-20 text-xs", md: "size-28 text-sm", lg: "size-36 text-base" } as const;

interface StickerProps {
  children: ReactNode;
  tone?: Tone;
  shape?: "circle" | "burst";
  size?: keyof typeof SIZES;
  rotate?: number;
  className?: string;
  /** Decorative stickers are hidden from assistive tech by default */
  decorative?: boolean;
}

/** Round/burst stickers. Rule: max two per composition. */
export function Sticker({
  children,
  tone = "sun",
  shape = "circle",
  size = "md",
  rotate = 0,
  className,
  decorative = true,
}: StickerProps) {
  return (
    <span
      aria-hidden={decorative || undefined}
      className={cn(
        "inline-grid shrink-0 place-items-center p-3 text-center font-display leading-[0.95] drop-shadow-[0_6px_10px_oklch(0.205_0_0/0.25)]",
        shape === "circle" && "rounded-full border-2 border-ink",
        toneFill[tone],
        SIZES[size],
        className,
      )}
      style={{
        rotate: `${clampRotation(rotate) * 2}deg`,
        clipPath: shape === "burst" ? BURST : undefined,
      }}
    >
      <span className="block">{children}</span>
    </span>
  );
}
