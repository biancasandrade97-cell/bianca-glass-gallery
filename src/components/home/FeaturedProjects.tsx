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
import { Reveal } from "@/components/motion/Reveal";

export function FeaturedProjects() {
  const viewer = useCaseViewer(FEATURED_PROJECTS);

  return (
    <div className="relative">
      <BrandSymbol name="serpente" tone="electric" className="absolute -right-8 top-2 hidden w-40 md:block" />
      <BrandSymbol name="folhagem" tone="mint" className="absolute -left-14 -bottom-6 hidden w-44 lg:block" />
      <section aria-labelledby="destaques-title" className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10">
        <Reveal>
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading number="02" kicker="CASES" id="destaques-title" title="Projetos em destaque" className="flex-1" />
            <DecorativeNote arrow="left" className="lg:mb-3">clique para abrir o case</DecorativeNote>
          </div>
        </Reveal>
        <ProjectMosaic projects={FEATURED_PROJECTS} rows={FEATURED_ROWS} onOpen={viewer.open} variant="scrap" />
        <Reveal className="mt-16 flex justify-center">
          <Link to="/cases" className="button-secondary group">
            Ver todos os projetos
            <span className="button-arrow"><ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </Link>
        </Reveal>
        <CaseModal viewer={viewer} />
      </section>
    </div>
  );
}
