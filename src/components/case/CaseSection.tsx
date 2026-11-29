import type { ReactNode } from "react";

import type { CaseBlock } from "@/data/types";
import { cn } from "@/lib/utils";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { Tape } from "@/components/scrapbook/Tape";
import { CaseImageFigure } from "./CaseImageFigure";

interface CaseSectionProps {
  number: number;
  title: string;
  children: ReactNode;
  id?: string;
}

/** Numbered narrative step inside the case modal. */
export function CaseSection({ number, title, children, id }: CaseSectionProps) {
  return (
    <section aria-labelledby={id} className="border-t border-ink/80 pt-6">
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-display text-5xl text-ink/15 sm:text-6xl" aria-hidden>
          {String(number).padStart(2, "0")}
        </span>
        <h3 id={id} className="meta flex items-center gap-2 text-ink">
          <span className="inline-block size-2 rounded-full bg-sun ring-1 ring-ink" aria-hidden />
          {String(number).padStart(2, "0")} — {title}
        </h3>
      </div>
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}

export function CaseBlockView({ block, index }: { block: CaseBlock; index: number }) {
  switch (block.type) {
    case "text":
      return (
        <div className="grid gap-4 md:grid-cols-12">
          {block.title && (
            <h4 className="font-display text-3xl text-ink md:col-span-4 md:text-4xl">{block.title}</h4>
          )}
          <p className={cn("max-w-prose text-lg leading-relaxed text-ink-soft", block.title ? "md:col-span-8" : "md:col-span-12")}>
            {block.body}
          </p>
        </div>
      );
    case "facts":
      return (
        <dl className="grid gap-4 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <div key={item.label} className={cn("rounded-xl border border-ink p-5", i === 0 ? "bg-ink text-paper" : "bg-card")}>
              <dt className={cn("meta mb-2", i === 0 ? "text-sun" : "text-ink")}>{item.label}</dt>
              <dd className="leading-relaxed">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "image":
      return block.size === "inset" ? (
        <div className="relative mx-auto w-full max-w-md">
          <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} />
          <CaseImageFigure image={block.image} frame="aspect-[4/5]" />
        </div>
      ) : (
        <div className="relative">
          <Tape className="-top-3 left-6" rotate={-8} />
          <Tape className="-top-3 right-6" rotate={7} />
          <CaseImageFigure image={block.image} frame="aspect-[16/9]" />
        </div>
      );
    case "pair":
      return (
        <div className="grid gap-5 sm:grid-cols-2">
          {block.images.map((image, i) => (
            <CaseImageFigure key={i} image={image} frame="aspect-[4/3]" className={i === 1 ? "sm:mt-10" : undefined} />
          ))}
        </div>
      );
    case "gallery":
      return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {block.images.map((image, i) => (
            <CaseImageFigure
              key={i}
              image={image}
              frame={i === 0 ? "aspect-[4/5]" : "aspect-square"}
              className={i === 0 ? "row-span-2 md:row-span-1" : undefined}
            />
          ))}
        </div>
      );
    case "detail":
      return (
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <div className="pointer-events-none absolute -inset-2 rounded-2xl border-2 border-dashed border-sun-deep" aria-hidden />
            <CaseImageFigure image={block.image} frame="aspect-[3/2]" />
          </div>
          <div className="md:col-span-5">
            <DecorativeNote rotate={index % 2 ? 2 : -3} className="text-3xl">
              {block.note}
            </DecorativeNote>
          </div>
        </div>
      );
    case "note":
      return (
        <div className="flex justify-center">
          <DecorativeNote rotate={-2} arrow="left" className="text-3xl">
            {block.text}
          </DecorativeNote>
        </div>
      );
  }
}
