import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { FEATURED_PROJECTS } from "@/data/projects";
import { categoryLabel } from "@/data/categories";
import { coverSrc } from "@/lib/cover";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { CaseModal } from "@/components/case/CaseModal";
import { useCaseViewer } from "@/components/case/useCaseViewer";

const SLIDE_MS = 5200;

/** Barra de vidro do hero: o case em destaque, contador, progresso e setas. Clicar abre o case. */
export function HeroProjectSlider() {
  const projects = FEATURED_PROJECTS;
  const viewer = useCaseViewer(projects);
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = projects.length;
  const project = projects[index];
  const autoplay = !reduceMotion && !paused && total > 1 && !viewer.project;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % total), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index, total]);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (!project) return null;
  const go = (step: number) => setIndex((i) => (i + step + total) % total);
  const pad = (n: number) => String(n).padStart(2, "0");
  const thumb = project.thumbnail.poster ?? coverSrc(project.thumbnail, reduceMotion);

  return (
    <div
      className="glass relative z-10 flex w-full max-w-[640px] items-center gap-3 rounded-3xl p-2.5 pr-3 shadow-lift sm:gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Cases em destaque"
    >
      <button
        type="button"
        data-case-trigger={project.id}
        aria-haspopup="dialog"
        aria-label={`Abrir case ${project.title}`}
        onClick={(e) => viewer.open(project.id, e.currentTarget)}
        className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left sm:gap-4"
      >
        <span className="relative block h-16 w-20 flex-none overflow-hidden rounded-2xl sm:h-[72px] sm:w-24">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={project.id}
              src={thumb}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </AnimatePresence>
        </span>
        <span className="min-w-0" aria-live="polite">
          <span className="flex items-center gap-2">
            {project.categories[0] && (
              <span className="meta truncate rounded-full bg-sun px-2 py-0.5 !text-[0.6rem] text-on-accent">
                {categoryLabel(project.categories[0])}
              </span>
            )}
            <span className="meta shrink-0 !text-[0.6rem] text-muted-foreground">
              Nº {pad(index + 1)}
            </span>
          </span>
          <span className="mt-1.5 block truncate font-display text-2xl transition-colors group-hover:text-sun">
            {project.title}
          </span>
        </span>
      </button>

      <div className="flex flex-none items-center gap-2 sm:gap-3">
        <span className="meta hidden tabular-nums sm:inline">{pad(index + 1)}</span>
        <span
          className="relative hidden h-0.5 w-16 overflow-hidden rounded-full bg-border sm:block"
          aria-hidden
        >
          <motion.span
            key={`${project.id}-${autoplay}`}
            className="absolute inset-y-0 left-0 bg-sun"
            initial={{ width: autoplay ? "0%" : "100%" }}
            animate={{ width: "100%" }}
            transition={{ duration: autoplay ? SLIDE_MS / 1000 : 0, ease: "linear" }}
          />
        </span>
        <span className="meta hidden tabular-nums text-muted-foreground sm:inline">
          {pad(total)}
        </span>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Case anterior"
          className="tag-glass grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:text-sun"
        >
          <ArrowLeft className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Próximo case"
          className="grid size-10 cursor-pointer place-items-center rounded-full bg-sun text-on-accent transition-transform hover:translate-x-0.5"
        >
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>

      <CaseModal viewer={viewer} />
    </div>
  );
}
