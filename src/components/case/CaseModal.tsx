import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { motion, type Variants } from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { categoryLabel } from "@/data/categories";
import { CaseBlockView, CaseSection } from "./CaseSection";
import { CaseNavigation } from "./CaseNavigation";
import { CaseImageFigure } from "./CaseImageFigure";
import { CaseVideoFigure } from "./CaseVideoFigure";
import type { CaseViewer } from "./useCaseViewer";
import { EditorialTag } from "@/components/scrapbook/EditorialTag";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { Sticker } from "@/components/scrapbook/Sticker";
import { BrandSymbol, SYMBOL_NAMES } from "@/components/scrapbook/BrandSymbol";
import { Button } from "@/components/ui/button";
import churrasquearLogo from "../../../logo-churrasquear.png?url";
const reservaLogo = import.meta.glob<string>("/logo-reserva.png", { eager: true, query: "?url", import: "default" })["/logo-reserva.png"];

const articleVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 70 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, staggerChildren: 0.07, delayChildren: 0.12 } },
  exit: (direction: number) => ({ opacity: 0, x: direction * -55, transition: { duration: 0.28 } }),
};

const itemVariants: Variants = {
  enter: { opacity: 0, y: 18, filter: "blur(10px)" },
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } },
};

const reducedArticleVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const reducedItemVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
};

/** Glass case window with a shared card image and preserved Radix focus/keyboard behavior. */
export function CaseModal({ viewer }: { viewer: CaseViewer }) {
  const { project: activeProject, index: activeIndex, total: activeTotal, prev: activePrev, next: activeNext, close, goPrev, goNext, restoreFocus } = viewer;
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [present, setPresent] = useState(false);
  const lastProject = useRef(activeProject);
  const lastIndex = useRef(activeIndex);
  const lastTotal = useRef(activeTotal);
  const lastPrev = useRef(activePrev);
  const lastNext = useRef(activeNext);

  if (activeProject) {
    lastProject.current = activeProject;
    lastIndex.current = activeIndex;
    lastTotal.current = activeTotal;
    lastPrev.current = activePrev;
    lastNext.current = activeNext;
  }

  const project = activeProject ?? lastProject.current;
  const index = activeProject ? activeIndex : lastIndex.current;
  const total = activeProject ? activeTotal : lastTotal.current;
  const prev = activeProject ? activePrev : lastPrev.current;
  const next = activeProject ? activeNext : lastNext.current;
  const previousIndex = useRef(-1);
  const direction = previousIndex.current < 0 ? 0 : index >= previousIndex.current ? 1 : -1;
  previousIndex.current = index;

  useEffect(() => {
    if (activeProject) {
      setPresent(true);
      return;
    }
    if (!present) return;
    const timeout = window.setTimeout(() => setPresent(false), 650);
    return () => window.clearTimeout(timeout);
  }, [activeProject, present]);

  useEffect(() => {
    if (activeProject || !present) return;
    const frame = requestAnimationFrame(restoreFocus);
    return () => cancelAnimationFrame(frame);
  }, [activeProject, present, restoreFocus]);

  useEffect(() => {
    if (!activeProject) return;
    scrollRef.current?.scrollTo({ top: 0 });
    const active = document.activeElement as HTMLButtonElement | null;
    if (!active || active === document.body || active.disabled) closeRef.current?.focus();
  }, [activeProject?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKeyDown = (e: KeyboardEvent) => {
    if (!activeProject || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === "ArrowRight" && next) goNext();
    if (e.key === "ArrowLeft" && prev) goPrev();
  };

  let step = 1;

  return (
    <Dialog.Root open={!!activeProject} onOpenChange={(open) => !open && close()}>
      <>
        {(activeProject || present) && project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="case-overlay fixed inset-0 z-50" style={{ pointerEvents: activeProject ? "auto" : "none" }} initial={{ opacity: 0 }} animate={{ opacity: activeProject ? 1 : 0 }} transition={{ duration: 0.35 }} />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              onOpenAutoFocus={(e) => { e.preventDefault(); closeRef.current?.focus(); }}
              onCloseAutoFocus={(e) => { e.preventDefault(); restoreFocus(); }}
              onKeyDown={onKeyDown}
              onClick={(e: MouseEvent<HTMLDivElement>) => { if (e.target === e.currentTarget) close(); }}
            >
              <motion.div className="fixed inset-0 z-50 grid place-items-center p-2 focus:outline-none sm:p-5" style={{ pointerEvents: activeProject ? "auto" : "none" }} initial={{ opacity: 0 }} animate={{ opacity: activeProject ? 1 : 0 }} transition={{ duration: 0.3 }}>
                <motion.div
                  className="case-panel relative flex h-full w-full max-w-[1240px] flex-col overflow-hidden rounded-[28px] border border-border sm:h-[88vh] sm:rounded-[32px]"
                  initial={{ y: 26, scale: 0.985 }}
                  animate={activeProject ? { y: 0, scale: 1 } : { y: 18, scale: 0.985 }}
                  transition={{ type: "spring", duration: 0.6, bounce: 0.1 }}
                >
                  <div className="glass m-3 flex shrink-0 items-center justify-between gap-3 rounded-full px-3 py-2 sm:mx-5 sm:mt-5 sm:px-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <EditorialTag tone="sun" solid className="hidden sm:inline-flex">Case</EditorialTag>
                      <span className="meta hidden truncate text-muted-foreground md:block">{project.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CaseNavigation index={index} total={total} prev={prev} next={next} onPrev={goPrev} onNext={goNext} />
                      <span className="mx-1 h-6 w-px bg-border" aria-hidden />
                      <Dialog.Close ref={closeRef} className="tag-glass inline-grid size-10 cursor-pointer place-items-center rounded-full text-sun transition-transform duration-300 hover:rotate-90" aria-label="Fechar case">
                        <X className="size-5" aria-hidden />
                      </Dialog.Close>
                    </div>
                  </div>

                  <p className="sr-only" aria-live="polite">Projeto {index + 1} de {total}: {project.title}</p>

                  <div ref={scrollRef} className="relative flex-1 overflow-y-auto overscroll-contain">
                    <>
                      <motion.article
                        key={project.id}
                        custom={direction}
                        variants={reduceMotion ? reducedArticleVariants : articleVariants}
                        initial="enter"
                        animate="center"
                        className="mx-auto flex max-w-5xl flex-col gap-16 px-5 pb-12 pt-8 sm:px-10 sm:pt-12"
                      >
                        <motion.section variants={reduceMotion ? reducedItemVariants : itemVariants} className="relative">
                          <div className="mb-5 flex flex-wrap items-center gap-3">
                            <span className="meta text-sun">[ {String(step++).padStart(2, "0")} ] Abertura</span>
                            <span className="h-px flex-1 bg-border" aria-hidden />
                            <span className="meta text-muted-foreground tabular-nums">{project.year}</span>
                          </div>
                          <div className="relative">
                            <Dialog.Title className="font-display text-6xl sm:text-8xl">{project.title}</Dialog.Title>
                            {project.demo !== false && <BrandSymbol name={SYMBOL_NAMES[index % SYMBOL_NAMES.length] ?? "espiral"} tone={project.accent === "sun" ? "bubblegum" : project.accent} className="absolute -right-2 -top-2 hidden w-16 sm:block" />}
                          </div>
                          <div className="mt-6 flex flex-wrap items-center gap-2">
                            {project.categories.map((category, i) => <EditorialTag key={category} tone={i === 0 ? project.accent : "paper"} solid={i === 0}>{categoryLabel(category)}</EditorialTag>)}
                            {project.demo !== false && <EditorialTag tone="paper" size="sm">Demo</EditorialTag>}
                          </div>
                          {(project.id === "kitano-churrasquear" || project.id === "kitano-reserva") ? (
                            <div className="mt-6 grid items-center gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                              <Dialog.Description className="max-w-2xl whitespace-pre-line font-light leading-relaxed text-muted-foreground">
                                <strong className="font-semibold text-foreground">{project.description.split("\n\n")[0]}</strong>{"\n\n"}{project.description.split("\n\n").slice(1).join("\n\n")}
                              </Dialog.Description>
                              {(project.id === "kitano-churrasquear" || reservaLogo) && <img src={project.id === "kitano-churrasquear" ? churrasquearLogo : reservaLogo} alt={project.id === "kitano-churrasquear" ? "Kitano Churrasquear" : "Kitano Reserva"} className="mx-auto h-auto w-full max-w-[240px] object-contain md:max-w-[280px]" />}
                            </div>
                          ) : (
                            <Dialog.Description className={project.description ? "mt-6 max-w-2xl font-light leading-relaxed text-muted-foreground" : "sr-only"}>{project.description || project.title}</Dialog.Description>
                          )}
                          <div className="relative mt-10">
                            <div className="absolute -right-3 -top-8 z-10 hidden sm:block"><Sticker tone={project.accent} size="md">case<br />{String(index + 1).padStart(2, "0")}</Sticker></div>
                            {project.heroVideo ? (
                              <CaseVideoFigure video={project.heroVideo} natural layoutId={`case-image-${project.id}`} />
                            ) : project.hero ? (
                              <CaseImageFigure image={project.hero} natural layoutId={`case-image-${project.id}`} />
                            ) : (
                              <CaseImageFigure image={project.thumbnail} frame="aspect-[16/10]" layoutId={`case-image-${project.id}`} />
                            )}
                          </div>
                          {project.demo !== false && <DecorativeNote className="mt-4" arrow="left">imagem principal — troque pela sua</DecorativeNote>}
                        </motion.section>

                        {project.sections.filter((section) => section.blocks.length > 0).map((section) => (
                          <motion.div variants={reduceMotion ? reducedItemVariants : itemVariants} key={section.id}>
                            <CaseSection id={`${section.id}-t`} number={step++} title={section.title}>
                              {section.blocks.map((block, i) => <CaseBlockView key={i} block={block} index={i} />)}
                            </CaseSection>
                          </motion.div>
                        ))}

                        {project.credits.length > 0 && (
                          <motion.div variants={reduceMotion ? reducedItemVariants : itemVariants}>
                            <CaseSection id={`${project.id}-creditos`} number={step++} title="Créditos">
                              <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-3">
                                {project.credits.map((credit) => (
                                  <div key={credit.href ?? credit.label} className="border-l border-sun pl-4">
                                    <dt className="meta text-sun">{credit.label}</dt>
                                    <dd className="mt-1 font-light text-muted-foreground">
                                      {credit.href ? (
                                        <a href={credit.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
                                          {credit.value}
                                        </a>
                                      ) : credit.value}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </CaseSection>
                          </motion.div>
                        )}

                        {(project.appendix ?? []).filter((section) => section.blocks.length > 0).map((section) => (
                          <motion.div variants={reduceMotion ? reducedItemVariants : itemVariants} key={section.id}>
                            <CaseSection id={`${section.id}-t`} number={step++} title={section.title}>
                              {section.blocks.map((block, i) => <CaseBlockView key={i} block={block} index={i} />)}
                            </CaseSection>
                          </motion.div>
                        ))}

                        {project.cta && (
                          <motion.section variants={reduceMotion ? reducedItemVariants : itemVariants} className="glass flex flex-col items-start gap-6 rounded-[28px] border border-border p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
                            <p className="font-display text-4xl sm:text-5xl">{project.cta.title}</p>
                            <Button asChild className="shrink-0 rounded-full" size="lg">
                              <a href={project.cta.href}>
                                {project.cta.label} <ArrowUpRight aria-hidden />
                              </a>
                            </Button>
                          </motion.section>
                        )}

                        <motion.div variants={reduceMotion ? reducedItemVariants : itemVariants}>
                          <CaseNavigation variant="footer" index={index} total={total} prev={prev} next={next} onPrev={goPrev} onNext={goNext} />
                        </motion.div>
                      </motion.article>
                    </>
                  </div>
                </motion.div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </>
    </Dialog.Root>
  );
}
