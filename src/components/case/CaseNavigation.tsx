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

const barBtn =
  "inline-grid size-10 cursor-pointer place-items-center rounded-lg border border-ink bg-card text-ink transition-all hover:-translate-y-0.5 hover:bg-sun disabled:cursor-not-allowed disabled:border-dashed disabled:bg-transparent disabled:text-ink/30 disabled:hover:translate-y-0";

export function CaseNavigation({ index, total, prev, next, onPrev, onNext, variant = "bar" }: CaseNavigationProps) {
  if (variant === "bar") {
    return (
      <div className="flex items-center gap-2">
        <button type="button" className={barBtn} onClick={onPrev} disabled={!prev} aria-label={prev ? `Projeto anterior: ${prev.title}` : "Projeto anterior (indisponível)"}>
          <ArrowLeft className="size-4" aria-hidden />
        </button>
        <span className="rounded-md bg-ink px-2.5 py-2 font-mono text-xs font-bold text-sun" aria-hidden>
          {pad(index + 1)} / {pad(total)}
        </span>
        <button type="button" className={barBtn} onClick={onNext} disabled={!next} aria-label={next ? `Próximo projeto: ${next.title}` : "Próximo projeto (indisponível)"}>
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
    );
  }

  const card =
    "group flex min-h-28 flex-1 cursor-pointer flex-col justify-between gap-3 rounded-2xl border border-ink p-5 text-left transition-all disabled:cursor-not-allowed disabled:border-dashed disabled:text-ink/35";

  return (
    <nav aria-label="Navegar entre cases" className="flex flex-col gap-3 sm:flex-row">
      <button type="button" onClick={onPrev} disabled={!prev} className={cn(card, "bg-card enabled:hover:bg-paper-deep")}>
        <span className="meta flex items-center gap-2">
          <ArrowLeft className="size-4 transition-transform group-enabled:group-hover:-translate-x-1" aria-hidden />
          Projeto anterior
        </span>
        <span className="font-display text-3xl">{prev ? prev.title : "Início da lista"}</span>
      </button>
      <button type="button" onClick={onNext} disabled={!next} className={cn(card, "items-end text-right enabled:bg-sun enabled:shadow-[4px_4px_0_var(--ink)] enabled:hover:-translate-y-0.5")}>
        <span className="meta flex items-center gap-2">
          Próximo projeto
          <ArrowRight className="size-4 transition-transform group-enabled:group-hover:translate-x-1" aria-hidden />
        </span>
        <span className="font-display text-3xl">{next ? next.title : "Fim da lista"}</span>
      </button>
    </nav>
  );
}
