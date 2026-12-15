import { useRef, type CSSProperties, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useSpring, type MotionStyle } from "framer-motion";

import { categoryLabel } from "@/data/categories";
import type { Project } from "@/data/types";
import type { MosaicSlot } from "@/lib/projects";
import { coverSrc } from "@/lib/cover";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";

interface ProjectCardProps {
  project: Project;
  index: number;
  slot: MosaicSlot;
  onOpen: (id: string, trigger: HTMLElement) => void;
  variant?: "grid" | "scrap";
}

export function ProjectCard({ project, index, slot, onOpen }: ProjectCardProps) {
  const lead = slot.ratio !== null;
  const number = String(index + 1).padStart(2, "0");
  const cardRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,.22), transparent 44%)`;
  const style = { "--span": slot.span, "--ratio": slot.ratio ?? "auto" } as CSSProperties as MotionStyle;

  const move = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rawRotateX.set((0.5 - py) * 3.5);
    rawRotateY.set((px - 0.5) * 3.5);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const leave = () => { rawRotateX.set(0); rawRotateY.set(0); };

  return (
    <motion.li
      className={cn("flex flex-col lg:col-span-(--span)", slot.fullOnTablet && "sm:col-span-2")}
      style={style}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 34, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: Math.min(index, 8) * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <motion.button
        ref={cardRef}
        type="button"
        data-case-trigger={project.id}
        aria-haspopup="dialog"
        aria-label={`Abrir case ${project.title}`}
        onClick={(e) => onOpen(project.id, e.currentTarget)}
        onPointerMove={move}
        onPointerLeave={leave}
        className="project-card group relative flex h-full w-full cursor-pointer flex-col text-left"
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
      >
        <span className="flex h-full flex-col rounded-[29px] bg-glass-border p-px transition-all duration-500 group-hover:bg-[image:var(--gradient-warm)] group-hover:shadow-lift">
          <motion.span
            layoutId={`case-image-${project.id}`}
            transition={{ type: "spring", duration: 0.6, bounce: 0.12 }}
            className={cn(
              "project-frame glass relative block overflow-hidden rounded-[28px]",
              "aspect-[4/3] sm:aspect-[4/5]",
              slot.fullOnTablet && "sm:aspect-[16/9]",
              lead ? "lg:aspect-(--ratio)" : "lg:aspect-auto lg:min-h-0 lg:flex-1",
            )}
          >
            <img
              src={coverSrc(project.thumbnail, reduceMotion)}
              alt={project.thumbnail.alt}
              width={project.thumbnail.width}
              height={project.thumbnail.height}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: project.thumbnail.position }}
              className={cn("absolute inset-0 h-full w-full transition-transform duration-700 ease-out", project.id !== "torresmofest" && project.id !== "kim" && project.id !== "la-serenissima" && project.id !== "espro" && project.id !== "kitano-churrasquear" && project.id !== "kitano-reserva" && "group-hover:scale-[1.055]", project.id === "torresmofest" ? "object-cover object-left" : (project.id === "kim" || project.id === "la-serenissima" || project.id === "espro") ? "object-cover object-center" : project.thumbnail.fit === "contain" ? "object-contain" : "object-cover")}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" aria-hidden />
            <motion.span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: glow }} aria-hidden />
            <span className="absolute left-4 top-4"><EditorialTag tone="paper" size="sm" solid>Nº {number}</EditorialTag></span>
            <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-sun text-on-accent shadow-sticker transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
            <span className="pointer-events-none absolute bottom-4 left-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <EditorialTag tone="sun" solid size="lg">Explorar case ↗</EditorialTag>
            </span>
          </motion.span>
        </span>
        <span className="mt-4 flex items-start justify-between gap-4 px-1">
          <span className="min-w-0">
            <span className="block font-display text-2xl lg:text-3xl">{project.title}</span>
            <span className="meta mt-1.5 block truncate text-muted-foreground">{project.categories.map(categoryLabel).join(" · ")}</span>
          </span>
          <span className="meta shrink-0 pt-1 text-sun tabular-nums">{project.year}</span>
        </span>
      </motion.button>
    </motion.li>
  );
}
