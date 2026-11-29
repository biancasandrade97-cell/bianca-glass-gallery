import { CATEGORIES } from "@/data/categories";
import type { Tone } from "@/data/types";
import { ALL_FILTER, type FilterId } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { toneDot } from "@/components/scrapbook/tones";

interface ProjectFiltersProps {
  active: FilterId;
  counts: Record<string, number>;
  onChange: (filter: FilterId) => void;
}

const ROTATIONS = [-2, 1.5, -1, 2, -1.5, 1, -2.5];

export function ProjectFilters({ active, counts, onChange }: ProjectFiltersProps) {
  const options: { id: FilterId; label: string; tone: Tone }[] = [
    { id: ALL_FILTER, label: "Todos", tone: "ink" },
    ...CATEGORIES.map((c) => ({ id: c.id as FilterId, label: c.label, tone: c.tone as Tone })),
  ];

  return (
    <div role="group" aria-label="Filtrar projetos por categoria" className="flex flex-wrap gap-x-2.5 gap-y-3">
      {options.map((opt, i) => {
        const isActive = active === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.id)}
            style={{ rotate: `${ROTATIONS[i % ROTATIONS.length]}deg` }}
            className={cn(
              "cut-label group inline-flex cursor-pointer items-center gap-2 border border-ink px-3.5 py-2.5 font-mono text-[0.72rem] font-bold uppercase tracking-[0.06em] text-ink transition-all duration-200",
              isActive
                ? "scale-105 bg-sun shadow-[3px_3px_0_var(--ink)]"
                : "bg-card hover:-translate-y-0.5 hover:bg-paper-deep",
            )}
          >
            <span
              aria-hidden
              className={cn("size-2.5 rounded-full border border-ink", isActive ? "bg-ink" : toneDot[opt.tone])}
            />
            {opt.label}
            <sup className="text-[0.6rem] opacity-70">{String(counts[opt.id] ?? 0).padStart(2, "0")}</sup>
          </button>
        );
      })}
    </div>
  );
}
