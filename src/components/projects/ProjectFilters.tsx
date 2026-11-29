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

export function ProjectFilters({ active, counts, onChange }: ProjectFiltersProps) {
  const options: { id: FilterId; label: string; tone: Tone }[] = [
    { id: ALL_FILTER, label: "Todos", tone: "sun" },
    ...CATEGORIES.map((c) => ({ id: c.id as FilterId, label: c.label, tone: c.tone as Tone })),
  ];

  return (
    <div role="group" aria-label="Filtrar projetos por categoria" className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const isActive = active === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.id)}
            className={cn(
              "group inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2.5 font-mono text-[0.66rem] font-bold uppercase tracking-[0.07em] transition-all duration-300",
              isActive ? "border-sun bg-sun text-on-accent shadow-[0_0_28px_-12px_var(--sun)]" : "tag-glass text-muted-foreground hover:-translate-y-0.5 hover:text-foreground",
            )}
          >
            <span aria-hidden className={cn("size-2 rounded-full", isActive ? "bg-on-accent" : toneDot[opt.tone])} />
            {opt.label}
            <sup className="text-[0.58rem] tabular-nums opacity-70">{String(counts[opt.id] ?? 0).padStart(2, "0")}</sup>
          </button>
        );
      })}
    </div>
  );
}
