import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { DrawnArrow } from "./Doodles";
import { clampRotation } from "./tones";

interface DecorativeNoteProps {
  children: ReactNode;
  rotate?: number;
  arrow?: "left" | "right" | "none";
  className?: string;
}

/** Handwritten margin note (Caveat). Supports content, never replaces it. */
export function DecorativeNote({ children, rotate = -3, arrow = "none", className }: DecorativeNoteProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2 font-hand text-2xl text-ink-soft", className)}
      style={{ rotate: `${clampRotation(rotate)}deg` }}
    >
      {arrow === "left" && <DrawnArrow className="h-6 w-12 -scale-x-100 text-ink" />}
      <span>{children}</span>
      {arrow === "right" && <DrawnArrow className="h-6 w-12 text-ink" />}
    </span>
  );
}
