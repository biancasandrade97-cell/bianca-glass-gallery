import type { HTMLAttributes } from "react";

import type { Tone } from "@/data/types";
import { cn } from "@/lib/utils";
import { toneDot, toneFill } from "./tones";

export interface EditorialTagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  shape?: "rect" | "pill" | "cut";
  rotate?: number;
  solid?: boolean;
  dot?: boolean;
}

const SIZES = {
  sm: "px-2.5 py-1.5 text-[0.6rem]",
  md: "px-3 py-2 text-[0.66rem]",
  lg: "px-4 py-2.5 text-xs",
};

/** Glass pill with a brand-color dot; solid is reserved for the primary tag. */
export function EditorialTag({
  tone = "paper",
  size = "md",
  shape = "pill",
  solid = false,
  dot = true,
  className,
  children,
  ...props
}: EditorialTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full font-mono font-bold uppercase leading-none tracking-[0.09em]",
        solid ? toneFill[tone] : "tag-glass text-foreground",
        SIZES[size],
        shape === "rect" && "rounded-xl",
        className,
      )}
      {...props}
    >
      {dot && <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", solid ? "bg-current" : toneDot[tone])} />}
      {children}
    </span>
  );
}

export const tagVariants = EditorialTag;
