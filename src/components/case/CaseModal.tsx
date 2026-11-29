import { useEffect, useRef, type KeyboardEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { categoryLabel } from "@/data/categories";
import { CaseBlockView, CaseSection } from "./CaseSection";
import { CaseNavigation } from "./CaseNavigation";
import { CaseImageFigure } from "./CaseImageFigure";
import type { CaseViewer } from "./useCaseViewer";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { Sticker } from "@/components/scrapbook/Sticker";
import { Tape } from "@/components/scrapbook/Tape";
import { BrandSymbol, SYMBOL_NAMES } from "@/components/scrapbook/BrandSymbol";

/** Floating scrapbook window; the mosaic stays visible behind it. */
export function CaseModal({ viewer }: { viewer: CaseViewer }) {
  const { project, index, total, prev, next, close, goPrev, goNext, restoreFocus } = viewer;
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // New case → back to the top, and keep focus inside the dialog.
  useEffect(() => {
    if (!project) return;
    scrollRef.current?.scrollTo({ top: 0 });
    const active = document.activeElement as HTMLButtonElement | null;
    if (!active || active === document.body || active.disabled) closeRef.current?.focus();
  }, [project?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === "ArrowRight" && next) goNext();
    if (e.key === "ArrowLeft" && prev) goPrev();
  };

  let step = 1;

  return (
    <Dialog.Root open={!!project} onOpenChange={(o) => !o && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            closeRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            restoreFocus();
          }}
          onKeyDown={onKeyDown}
          className="paper-surface fixed left-1/2 top-1/2 z-50 flex h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-ink shadow-lift duration-300 focus:outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-bottom-4 sm:h-[85vh] sm:w-[80vw] sm:max-w-[1200px]"
        >
          {project && (
            <>
              {/* Sticky control bar — close and navigation always reachable */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-ink bg-background/95 px-3 py-2.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-2">
                  <EditorialTag tone="sun" rotate={-2} className="hidden sm:inline-flex">
                    Case
                  </EditorialTag>
                  <span className="meta hidden truncate text-ink md:block">{project.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CaseNavigation index={index} total={total} prev={prev} next={next} onPrev={goPrev} onNext={goNext} />
                  <span className="mx-1 h-6 w-px bg-ink/30" aria-hidden />
                  <Dialog.Close
                    ref={closeRef}
                    className="inline-grid size-10 cursor-pointer place-items-center rounded-lg border border-ink bg-ink text-sun transition-transform hover:rotate-90"
                    aria-label="Fechar case"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
              </div>

              <p className="sr-only" aria-live="polite">
                Projeto {index + 1} de {total}: {project.title}
              </p>

              <div ref={scrollRef} className="relative flex-1 overflow-y-auto overscroll-contain">
                <article key={project.id} className="animate-case-in mx-auto flex max-w-5xl flex-col gap-16 px-5 pb-12 pt-8 sm:px-10 sm:pt-12">
                  {/* 01 — Abertura */}
                  <section aria-labelledby="case-title" className="relative">
                    <div className="mb-5 flex flex-wrap items-center gap-2">
                      <span className="meta text-ink">{String(step++).padStart(2, "0")} — Abertura</span>
                      <span className="h-px flex-1 bg-ink" aria-hidden />
                      <span className="meta text-ink">{project.year}</span>
                    </div>
                    <div className="relative">
                      <Dialog.Title id="case-title" className="font-display text-6xl text-ink sm:text-8xl">
                        {project.title}
                      </Dialog.Title>
                      <BrandSymbol name={SYMBOL_NAMES[index % SYMBOL_NAMES.length]!} tone={project.accent === "sun" ? "bubblegum" : project.accent} rotate={index * 29} className="absolute -right-2 -top-2 hidden w-16 sm:block" />
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {project.categories.map((c, i) => (
                        <EditorialTag key={c} tone={i === 0 ? "sun" : "paper"} rotate={i % 2 ? 1.5 : -1.5}>
                          {categoryLabel(c)}
                        </EditorialTag>
                      ))}
                      <EditorialTag tone="ink" size="sm">Demo</EditorialTag>
                    </div>
                    <Dialog.Description className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
                      {project.description}
                    </Dialog.Description>
                    <div className="relative mt-10">
                      <Tape className="-top-3 left-10" rotate={-7} />
                      <Tape className="-bottom-3 right-12" rotate={5} />
                      <div className="absolute -right-3 -top-8 z-10 hidden sm:block">
                        <Sticker tone={project.accent} shape="burst" size="md" rotate={3}>
                          case
                          <br />
                          {String(index + 1).padStart(2, "0")}
                        </Sticker>
                      </div>
                      <CaseImageFigure image={project.thumbnail} frame="aspect-[16/10]" />
                    </div>
                    <DecorativeNote className="mt-4" arrow="left" rotate={-2}>
                      imagem principal — troque pela sua
                    </DecorativeNote>
                  </section>

                  {project.sections
                    .filter((s) => s.blocks.length > 0)
                    .map((section) => (
                      <CaseSection key={section.id} id={`${section.id}-t`} number={step++} title={section.title}>
                        {section.blocks.map((block, i) => (
                          <CaseBlockView key={i} block={block} index={i} />
                        ))}
                      </CaseSection>
                    ))}

                  {project.credits.length > 0 && (
                    <CaseSection id={`${project.id}-creditos`} number={step++} title="Créditos">
                      <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-3">
                        {project.credits.map((c) => (
                          <div key={c.label} className="border-l-2 border-sun pl-4">
                            <dt className="meta text-ink">{c.label}</dt>
                            <dd className="mt-1 text-ink-soft">{c.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </CaseSection>
                  )}

                  <CaseNavigation variant="footer" index={index} total={total} prev={prev} next={next} onPrev={goPrev} onNext={goNext} />
                </article>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
