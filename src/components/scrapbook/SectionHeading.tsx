import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  kicker: string;
  title: ReactNode;
  className?: string;
  id?: string;
}

/** Editorial numbering: "02 — Seleção" + oversized title + thin rule. */
export function SectionHeading({ number, kicker, title, className, id }: SectionHeadingProps) {
  return (
    <header className={cn("relative", className)}>
      <div className="mb-4 flex items-center gap-3 border-b border-ink pb-3">
        <span className="inline-grid h-7 min-w-10 place-items-center rounded-[4px] bg-ink px-2 font-mono text-xs font-bold text-sun">
          {number}
        </span>
        <span className="meta text-ink">{kicker}</span>
      </div>
      <h2 id={id} className="font-display text-5xl text-ink sm:text-6xl lg:text-7xl">
        {title}
      </h2>
    </header>
  );
}
