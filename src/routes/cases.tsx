import { useMemo } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { site } from "@/config/site";
import { isCategoryId, type CategoryId } from "@/data/categories";
import { PROJECTS } from "@/data/projects";
import { ALL_FILTER, countByCategory, filterProjects, type FilterId } from "@/lib/projects";
import { CaseModal } from "@/components/case/CaseModal";
import { useCaseViewer } from "@/components/case/useCaseViewer";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectMosaic } from "@/components/projects/ProjectMosaic";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { Reveal } from "@/components/motion/Reveal";

type CasesSearch = { categoria?: CategoryId };

export const Route = createFileRoute("/cases")({
  validateSearch: (search: Record<string, unknown>): CasesSearch => isCategoryId(search["categoria"]) ? { categoria: search["categoria"] } : {},
  head: () => ({
    meta: [
      { title: `Cases — ${site.brand}` },
      { name: "description", content: "Arquivo de projetos: branding, identidade visual, design gráfico, direção de arte e design digital." },
      { property: "og:title", content: `Cases — ${site.brand}` },
      { property: "og:description", content: "Arquivo de projetos: branding, identidade visual, design gráfico, direção de arte e design digital." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CasesPage,
});

function CasesPage() {
  const { categoria } = Route.useSearch();
  const navigate = useNavigate({ from: "/cases" });
  const active: FilterId = categoria ?? ALL_FILTER;
  const visible = useMemo(() => filterProjects(PROJECTS, active), [active]);
  const counts = useMemo(() => countByCategory(PROJECTS), []);
  const viewer = useCaseViewer(visible);
  const setFilter = (f: FilterId) => navigate({ search: f === ALL_FILTER ? {} : { categoria: f }, replace: true, resetScroll: false });

  return (
    <div className="relative">
      <div className="relative mx-auto max-w-[1400px] px-4 pb-10 pt-10 sm:px-6 lg:px-10 lg:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <span className="meta text-sun">[ 02 ] Cases</span>
            <span className="meta text-muted-foreground">Arquivo em construção</span>
          </div>
          <header className="cases-cover relative isolate -mx-4 flex h-[270px] items-center justify-center overflow-hidden sm:-mx-6 sm:h-[345px] lg:-mx-10 lg:h-[420px]">
            <div className="cases-cover-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
            <div className="cases-cover-orbit cases-cover-orbit-warm" aria-hidden />
            <div className="cases-cover-orbit cases-cover-orbit-cool" aria-hidden />
            <h1 className="relative z-10 font-cases text-[88px] font-black leading-none tracking-normal text-foreground [font-kerning:normal] sm:text-[144px] lg:text-[208px]">
              cases
            </h1>
            <BrandSymbol name="espiral" tone="sun" rotate={-12} className="absolute right-[8%] top-[6%] w-16 sm:right-[12%] sm:w-24 lg:right-[10%] lg:top-[4%] lg:w-32" />
            <BrandSymbol name="ziguezague" tone="bubblegum" rotate={-22} className="absolute bottom-[9%] left-[5%] w-16 sm:left-[9%] sm:w-20 lg:bottom-[7%] lg:left-[8%] lg:w-28" />
            <BrandSymbol name="arco" tone="electric" rotate={18} className="absolute bottom-[8%] right-[10%] w-10 sm:right-[9%] sm:w-16 lg:bottom-[7%] lg:right-[10%] lg:w-20" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-muted-foreground tabular-nums">{String(PROJECTS.length).padStart(2, "0")} projetos</span>
          </header>
        </Reveal>

        <div className="sticky top-20 z-30 -mx-4 mt-6 px-4 py-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
          <div className="glass-strong flex flex-col gap-4 rounded-3xl p-4 md:flex-row md:items-center md:justify-between">
            <ProjectFilters active={active} counts={counts} onChange={setFilter} />
            <p className="meta shrink-0 text-muted-foreground" aria-live="polite">
              <span className="rounded-full bg-sun px-2.5 py-1 text-on-accent tabular-nums">{String(visible.length).padStart(2, "0")}</span>{" "}
              {visible.length === 1 ? "projeto exibido" : "projetos exibidos"}
            </p>
          </div>
        </div>

        <div className="mt-12"><ProjectMosaic projects={visible} onOpen={viewer.open} animationKey={active} /></div>
        <CaseModal viewer={viewer} />
      </div>
    </div>
  );
}
