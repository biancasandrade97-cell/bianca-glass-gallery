import type { ReactNode } from "react";

import type { Tone } from "@/data/types";
import { cn } from "@/lib/utils";
import { toneRing } from "./tones";

const SIZES = { sm: "size-20 text-xs", md: "size-28 text-sm", lg: "size-36 text-base" } as const;

interface StickerProps {
  children: ReactNode;
  tone?: Tone;
  shape?: "circle" | "burst";
  size?: keyof typeof SIZES;
  rotate?: number;
  className?: string;
  decorative?: boolean;
}

/** Circular glass seal: the dashed orbit turns slowly while its label stays still. */
export function Sticker({ children, tone = "sun", size = "md", className, decorative = true }: StickerProps) {
  return (
    <span
      aria-hidden={decorative || undefined}
      className={cn("glass relative inline-grid shrink-0 place-items-center rounded-full p-4 text-center font-display leading-[0.95]", SIZES[size], className)}
    >
      <span className={cn("seal-ring absolute inset-1.5 rounded-full border border-dashed", toneRing[tone])} aria-hidden />
      <span className="relative block">{children}</span>
    </span>
  );
}
