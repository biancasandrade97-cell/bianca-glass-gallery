import type { Project } from "@/data/types";
import { CASES_ROWS, computeMosaicLayout } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectMosaicProps {
  projects: Project[];
  onOpen: (id: string, trigger: HTMLElement) => void;
  rows?: Parameters<typeof computeMosaicLayout>[1];
  variant?: "grid" | "scrap" | undefined;
  /** Changing the key replays the entrance animation (used by filters) */
  animationKey?: string | undefined;
}

/** 12-column asymmetric mosaic on desktop, 2 columns on tablet, 1 on mobile. */
export function ProjectMosaic({ projects, onOpen, rows = CASES_ROWS, variant, animationKey }: ProjectMosaicProps) {
  const layout = computeMosaicLayout(projects.length, rows);

  if (projects.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-ink p-10 text-center font-hand text-3xl text-ink-soft">
        nenhum projeto nesta categoria (ainda!)
      </p>
    );
  }

  return (
    <ul
      key={animationKey}
      className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14"
    >
      {projects.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={i}
          slot={layout[i] ?? { span: 12, ratio: "21 / 9", fullOnTablet: true }}
          onOpen={onOpen}
          variant={variant ?? "grid"}
        />
      ))}
    </ul>
  );
}
