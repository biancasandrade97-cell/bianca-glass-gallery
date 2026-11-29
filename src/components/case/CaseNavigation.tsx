import { ArrowLeft, ArrowRight } from "lucide-react";

import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

interface CaseNavigationProps {
  index: number;
  total: number;
  prev: Project | null;
  next: Project | null;
  onPrev: () => void;
  onNext: () => void;
  variant?: "bar" | "footer";
}

const pad = (n: number) => String(n).padStart(2, "0");
const barBtn = "tag-glass inline-grid size-10 cursor-pointer place-items-center rounded-full text-foreground transition-all hover:-translate-y-0.5 hover:border-sun hover:text-sun disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0";

export function CaseNavigation({ index, total, prev, next, onPrev, onNext, variant = "bar" }: CaseNavigationProps) {
  if (variant === "bar") {
    return (
      <div className="flex items-center gap-2">
        <button type="button" className={barBtn} onClick={onPrev} disabled={!prev} aria-label={prev ? `Projeto anterior: ${prev.title}` : "Projeto anterior (indisponível)"}>
          <ArrowLeft className="size-4" aria-hidden />
        </button>
        <span className="rounded-full bg-ink px-3 py-2 font-mono text-xs font-bold text-sun tabular-nums" aria-hidden>{pad(index + 1)} / {pad(total)}</span>
        <button type="button" className={barBtn} onClick={onNext} disabled={!next} aria-label={next ? `Próximo projeto: ${next.title}` : "Próximo projeto (indisponível)"}>
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
    );
  }

  const card = "group glass flex min-h-28 flex-1 cursor-pointer flex-col justify-between gap-3 rounded-3xl p-5 text-left transition-all enabled:hover:-translate-y-1 enabled:hover:border-sun disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <nav aria-label="Navegar entre cases" className="flex flex-col gap-3 sm:flex-row">
      <button type="button" onClick={onPrev} disabled={!prev} className={card}>
        <span className="meta flex items-center gap-2 text-muted-foreground"><ArrowLeft className="size-4 transition-transform group-enabled:group-hover:-translate-x-1" aria-hidden />Projeto anterior</span>
        <span className="font-display text-3xl">{prev ? prev.title : "Início da lista"}</span>
      </button>
      <button type="button" onClick={onNext} disabled={!next} className={cn(card, "items-end text-right enabled:bg-sun enabled:text-on-accent")}>
        <span className="meta flex items-center gap-2">Próximo projeto<ArrowRight className="size-4 transition-transform group-enabled:group-hover:translate-x-1" aria-hidden /></span>
        <span className="font-display text-3xl">{next ? next.title : "Fim da lista"}</span>
      </button>
    </nav>
  );
}
