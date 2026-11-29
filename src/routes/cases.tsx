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
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { Sticker } from "@/components/scrapbook/Sticker";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";

type CasesSearch = { categoria?: CategoryId };

export const Route = createFileRoute("/cases")({
  validateSearch: (search: Record<string, unknown>): CasesSearch =>
    isCategoryId(search["categoria"]) ? { categoria: search["categoria"] } : {},
  head: () => ({
    meta: [
      { title: `Cases — ${site.brand}` },
      {
        name: "description",
        content: "Arquivo de projetos: branding, identidade visual, design gráfico, direção de arte e design digital.",
      },
      { property: "og:title", content: `Cases — ${site.brand}` },
      {
        property: "og:description",
        content: "Arquivo de projetos: branding, identidade visual, design gráfico, direção de arte e design digital.",
      },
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

  const setFilter = (f: FilterId) =>
    navigate({
      search: f === ALL_FILTER ? {} : { categoria: f },
      replace: true,
      resetScroll: false,
    });

  return (
    <div className="relative">
    <BrandSymbol name="espiral" tone="bubblegum" rotate={30} className="absolute -right-14 top-20 hidden w-44 md:block" />
    <div className="relative mx-auto max-w-[1400px] px-4 pb-10 pt-10 sm:px-6 lg:px-10 lg:pt-16">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink pb-3">
        <span className="meta text-ink">02 — Cases</span>
        <span className="meta text-ink">Arquivo em construção</span>
      </div>

      <header className="relative grid gap-8 pt-10 lg:grid-cols-12 lg:pt-14">
        <h1 className="font-display text-[clamp(3.4rem,11vw,10rem)] text-ink lg:col-span-9">
          <span className="block">Arquivo de</span>
          <span className="block">
            <span className="highlight">projetos</span>.
          </span>
        </h1>
        <div className="relative flex items-end gap-6 lg:col-span-3 lg:flex-col lg:items-end lg:justify-end">
          <BrandSymbol name="arco" tone="electric" rotate={-10} className="absolute -left-4 top-0 hidden w-20 lg:block" />
          <Sticker tone="sun" size="md" rotate={-3}>
            {String(PROJECTS.length).padStart(2, "0")}
            <br />
            cases
          </Sticker>
          <DecorativeNote rotate={-3}>escolha uma etiqueta ↓</DecorativeNote>
        </div>
      </header>

      <div className="sticky top-16 z-30 -mx-4 mt-10 border-y border-ink bg-background/90 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <ProjectFilters active={active} counts={counts} onChange={setFilter} />
          <p className="meta shrink-0 text-ink" aria-live="polite">
            <span className="rounded-md bg-ink px-2 py-1 text-sun">{String(visible.length).padStart(2, "0")}</span>{" "}
            {visible.length === 1 ? "projeto exibido" : "projetos exibidos"}
          </p>
        </div>
      </div>

      <div className="mt-12">
        <ProjectMosaic projects={visible} onOpen={viewer.open} animationKey={active} />
      </div>

      <CaseModal viewer={viewer} />
    </div>
    </div>
  );
}
