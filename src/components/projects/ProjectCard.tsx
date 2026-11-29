import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

import { categoryLabel } from "@/data/categories";
import type { Project } from "@/data/types";
import type { MosaicSlot } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { Tape } from "@/components/scrapbook/Tape";

interface ProjectCardProps {
  project: Project;
  index: number;
  slot: MosaicSlot;
  onOpen: (id: string, trigger: HTMLElement) => void;
  variant?: "grid" | "scrap";
}

export function ProjectCard({ project, index, slot, onOpen, variant = "grid" }: ProjectCardProps) {
  const lead = slot.ratio !== null;
  const number = String(index + 1).padStart(2, "0");
  const style = {
    "--span": slot.span,
    "--ratio": slot.ratio ?? "auto",
    animationDelay: `${Math.min(index, 10) * 55}ms`,
  } as CSSProperties;

  return (
    <li
      className={cn(
        "animate-rise flex flex-col lg:col-span-(--span)",
        slot.fullOnTablet && "sm:col-span-2",
      )}
      style={style}
    >
      <button
        type="button"
        data-case-trigger={project.id}
        aria-haspopup="dialog"
        aria-label={`Abrir case ${project.title}`}
        onClick={(e) => onOpen(project.id, e.currentTarget)}
        className="group relative flex h-full w-full cursor-pointer flex-col text-left"
      >
        {variant === "scrap" && (
          <Tape className={cn("-top-3", index % 2 ? "right-8" : "left-8")} rotate={index % 2 ? 5 : -5} />
        )}
        <span
          className={cn(
            "relative block overflow-hidden rounded-2xl border border-ink bg-muted shadow-paper transition-shadow duration-300 group-hover:shadow-lift",
            "aspect-[4/3] sm:aspect-[4/5]",
            slot.fullOnTablet && "sm:aspect-[16/9]",
            lead ? "lg:aspect-(--ratio)" : "lg:aspect-auto lg:min-h-0 lg:flex-1",
          )}
        >
          <img
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            width={project.thumbnail.width}
            height={project.thumbnail.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.045] group-hover:opacity-95"
          />
          <span className="absolute left-3 top-3">
            <EditorialTag tone="paper" size="sm">
              Nº {number}
            </EditorialTag>
          </span>
          <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border border-ink bg-sun text-ink transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
          <span className="pointer-events-none absolute bottom-3 left-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <EditorialTag tone="sun" size="lg" rotate={-2} className="shadow-[3px_3px_0_var(--ink)]">
              Explorar case ↗
            </EditorialTag>
          </span>
        </span>
        <span className="mt-3 flex items-start justify-between gap-4">
          <span className="min-w-0">
            <span className="block font-display text-2xl text-ink lg:text-3xl">{project.title}</span>
            <span className="meta mt-1.5 block truncate text-muted-foreground">
              {project.categories.map(categoryLabel).join(" · ")}
            </span>
          </span>
          <span className="meta shrink-0 pt-1 text-ink">{project.year}</span>
        </span>
      </button>
    </li>
  );
}
