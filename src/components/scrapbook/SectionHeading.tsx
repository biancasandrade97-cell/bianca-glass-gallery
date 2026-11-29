import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  kicker: string;
  title: ReactNode;
  className?: string;
  id?: string;
}

export function SectionHeading({ number, kicker, title, className, id }: SectionHeadingProps) {
  return (
    <header className={cn("relative", className)}>
      <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
        <span className="meta inline-grid h-7 min-w-12 place-items-center rounded-full bg-sun px-2 text-on-accent">
          [ {number} ]
        </span>
        <span className="meta text-muted-foreground">{kicker}</span>
        <span className="ml-auto h-px w-16 bg-sun/60" aria-hidden />
      </div>
      <h2 id={id} className="font-display text-5xl sm:text-6xl lg:text-7xl">
        {title}
      </h2>
    </header>
  );
}
