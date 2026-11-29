import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";
import { clampRotation } from "./tones";

export const tagVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap border border-ink font-mono font-bold uppercase tracking-[0.06em] leading-none",
  {
    variants: {
      tone: {
        sun: "bg-sun text-ink",
        electric: "bg-electric text-ink",
        bubblegum: "bg-bubblegum text-ink",
        mint: "bg-mint text-ink",
        grape: "bg-grape text-on-accent",
        ink: "bg-ink text-sun",
        paper: "bg-card text-ink",
      },
      size: {
        sm: "px-2 py-1 text-[0.62rem]",
        md: "px-2.5 py-1.5 text-[0.7rem]",
        lg: "px-3.5 py-2 text-xs",
      },
      shape: {
        rect: "rounded-[4px]",
        pill: "rounded-full",
        cut: "cut-label",
      },
    },
    defaultVariants: { tone: "sun", size: "md", shape: "rect" },
  },
);

export interface EditorialTagProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {
  rotate?: number;
}

export function EditorialTag({ tone, size, shape, rotate, className, style, ...props }: EditorialTagProps) {
  return (
    <span
      className={cn(tagVariants({ tone, size, shape }), className)}
      style={{ rotate: rotate ? `${clampRotation(rotate)}deg` : undefined, ...style }}
      {...props}
    />
  );
}
