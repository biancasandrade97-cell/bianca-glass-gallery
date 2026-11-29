import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { FEATURED_PROJECTS } from "@/data/projects";
import { FEATURED_ROWS } from "@/lib/projects";
import { CaseModal } from "@/components/case/CaseModal";
import { useCaseViewer } from "@/components/case/useCaseViewer";
import { ProjectMosaic } from "@/components/projects/ProjectMosaic";
import { SectionHeading } from "@/components/scrapbook/SectionHeading";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";

export function FeaturedProjects() {
  const viewer = useCaseViewer(FEATURED_PROJECTS);

  return (
    <div className="relative">
    <BrandSymbol name="serpente" tone="electric" rotate={-8} className="absolute -right-8 top-2 hidden w-40 md:block" />
    <BrandSymbol name="folhagem" tone="mint" rotate={150} className="absolute -left-14 -bottom-6 hidden w-44 lg:block" />
    <section aria-labelledby="destaques-title" className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading number="02" kicker="CASES" id="destaques-title" title="Projetos em destaque" className="flex-1" />
        <DecorativeNote arrow="left" rotate={-3} className="lg:mb-3">
          clique para abrir o case
        </DecorativeNote>
      </div>

      <ProjectMosaic projects={FEATURED_PROJECTS} rows={FEATURED_ROWS} onOpen={viewer.open} variant="scrap" />

      <div className="mt-16 flex justify-center">
        <Link
          to="/cases"
          className="group inline-flex items-center gap-3 rounded-full border-2 border-ink bg-card px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider text-ink transition-all hover:-translate-y-0.5 hover:bg-sun hover:shadow-[4px_4px_0_var(--ink)]"
        >
          Ver todos os projetos
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>

      <CaseModal viewer={viewer} />
    </section>
    </div>
  );
}
