import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface DecorativeNoteProps {
  children: ReactNode;
  rotate?: number;
  arrow?: "left" | "right" | "none";
  className?: string;
}

/** Technical glass note; content is preserved without the old handwritten treatment. */
export function DecorativeNote({ children, arrow = "none", className }: DecorativeNoteProps) {
  return (
    <span className={cn("tag-glass meta inline-flex items-center gap-2 rounded-full px-3 py-2 text-muted-foreground", className)}>
      {arrow === "left" && <ArrowLeft className="size-3.5 text-sun" aria-hidden />}
      <span>{children}</span>
      {arrow === "right" && <ArrowRight className="size-3.5 text-sun" aria-hidden />}
    </span>
  );
}
