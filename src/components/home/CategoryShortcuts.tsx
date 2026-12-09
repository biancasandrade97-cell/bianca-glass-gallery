import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { animate, useInView } from "framer-motion";

import type { CategoryId } from "@/data/categories";
import { PROJECTS } from "@/data/projects";
import { countByCategory } from "@/lib/projects";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import type { SymbolName } from "@/components/scrapbook/symbol-paths";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface Shortcut {
  category: CategoryId;
  title: string;
  muted: string;
  text: string;
  extra?: string;
  className: string;
  dark: boolean;
  symbol: SymbolName;
}

/** Cada atalho leva para /cases já filtrado. A contagem vem de src/data/projects.ts. */
const SHORTCUTS: Shortcut[] = [
  {
    category: "design-grafico",
    title: "Branding",
    muted: "& identidade",
    text: "Marcas com estratégia, personalidade e sistema visual.",
    className: "gradient-warm",
    dark: true,
    symbol: "espiral",
  },
  {
    category: "branding",
    title: "Direção de arte",
    muted: "& campanhas",
    text: "Key visuals e campanhas: ideias que conectam e convertem.",
    extra: "IA generativa",
    className: "gradient-cool",
    dark: false,
    symbol: "serpente",
  },
];

const COUNTS = countByCategory(PROJECTS);

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(shown).padStart(2, "0")}
    </span>
  );
}

export function CategoryShortcuts() {
  return (
    <section
      id="atalhos"
      aria-label="Áreas de atuação"
      className="relative mx-auto max-w-none scroll-mt-28 px-4 pt-6 sm:px-6 lg:px-10"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {SHORTCUTS.map((s, i) => {
          const count = COUNTS[s.category] ?? 0;
          return (
            <Reveal key={s.category} delay={i * 0.08}>
              <Link
                to="/cases"
                search={{ categoria: s.category }}
                className={cn(
                  "group relative flex min-h-[300px] flex-col overflow-hidden rounded-[28px] p-8 shadow-lift transition-transform duration-500 hover:-translate-y-1 lg:min-h-[340px] lg:p-10",
                  s.className,
                  s.dark ? "text-on-accent" : "text-foreground",
                )}
              >
                <h3 className="font-display text-6xl lg:text-7xl xl:text-[5.2rem]">
                  {s.title}
                  <span
                    className={cn("block", s.dark ? "text-on-accent/55" : "text-foreground/55")}
                  >
                    {s.muted}
                  </span>
                </h3>
                <p
                  className={cn(
                    "mt-auto max-w-sm pt-10 text-base font-normal",
                    s.dark ? "text-on-accent/85" : "text-foreground/85",
                  )}
                >
                  {s.text}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="meta !text-sm font-bold">
                    <Counter value={count} /> {count === 1 ? "projeto" : "projetos"}
                    {s.extra ? ` · ${s.extra}` : ""}
                  </span>
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-full transition-transform duration-300 group-hover:translate-y-1",
                      s.dark ? "bg-ink text-sun" : "bg-foreground text-grape",
                    )}
                  >
                    <ArrowDown className="size-5" aria-hidden />
                  </span>
                </div>
                <BrandSymbol
                  name={s.symbol}
                  tone={s.dark ? "ink" : "paper"}
                  className="pointer-events-none absolute right-6 top-6 w-20 opacity-40 lg:w-24"
                />
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
