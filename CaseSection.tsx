import type { ReactNode } from "react";

import type { CaseBlock } from "@/data/types";
import { cn } from "@/lib/utils";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { CaseImageFigure } from "./CaseImageFigure";
import { CaseVideoFigure } from "./CaseVideoFigure";

interface CaseSectionProps {
  number: number;
  title: string;
  children: ReactNode;
  id?: string;
}

export function CaseSection({ number, title, children, id }: CaseSectionProps) {
  return (
    <section aria-labelledby={id} className="border-t border-border pt-7">
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-display text-5xl text-foreground/15 sm:text-6xl tabular-nums" aria-hidden>{String(number).padStart(2, "0")}</span>
        <h3 id={id} className="meta flex items-center gap-2 text-sun">
          <span className="inline-block size-1.5 rounded-full bg-sun shadow-sticker" aria-hidden />
          [ {String(number).padStart(2, "0")} ] {title}
        </h3>
      </div>
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}

function boardColumnsClass(columns?: 2 | 3 | 4) {
  switch (columns) {
    case 4:
      return "sm:grid-cols-2 xl:grid-cols-4";
    case 3:
      return "sm:grid-cols-2 lg:grid-cols-3";
    default:
      return "sm:grid-cols-2";
  }
}

function MockupBoard({ image, kind }: { image: Extract<CaseBlock, { type: "boards" }>['images'][number]; kind: "feed" | "story" | "email" }) {
  const frame = kind === "story" ? "aspect-[9/16]" : kind === "email" ? "aspect-[3/5]" : "aspect-[4/5]";
  return (
    <figure className="mx-auto w-full max-w-[280px] rounded-[30px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.06))] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.25)] backdrop-blur-md">
      <div className={cn("overflow-hidden rounded-[22px] ring-1 ring-inset ring-white/10", frame)}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-3 flex items-center justify-start gap-2 px-1" aria-hidden>
        <span className="size-3 rounded-full border border-white/90" />
        <span className="size-3 rounded-full border border-white/90" />
        <span className="size-3 rounded-full border border-white/90" />
      </div>
    </figure>
  );
}

export function CaseBlockView({ block, index }: { block: CaseBlock; index: number }) {
  switch (block.type) {
    case "text":
      return (
        <div className="grid gap-4 md:grid-cols-12">
          {block.title && <h4 className="font-display text-3xl md:col-span-4 md:text-4xl">{block.title}</h4>}
          <p className={cn("max-w-prose font-light leading-relaxed text-muted-foreground", block.title ? "md:col-span-8" : "md:col-span-12")}>{block.body}</p>
        </div>
      );
    case "facts":
      return (
        <dl className="grid gap-4 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <div key={item.label} className={cn("rounded-3xl border border-border p-5", i === 0 ? "bg-sun text-on-accent" : "glass")}>
              <dt className="meta mb-2">{item.label}</dt>
              <dd className="font-light leading-relaxed">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "image":
      if (block.size === "natural") return <CaseImageFigure image={block.image} natural />;
      return block.size === "inset" ? (
        <div className="relative mx-auto w-full max-w-md"><CaseImageFigure image={block.image} frame="aspect-[4/5]" /></div>
      ) : (
        <CaseImageFigure image={block.image} frame="aspect-[16/9]" />
      );
    case "video":
      return <CaseVideoFigure video={block.video} />;
    case "pair":
      return (
        <div className="grid gap-5 sm:grid-cols-2">
          {block.images.map((image, i) => <CaseImageFigure key={i} image={image} frame="aspect-[4/3]" className={i === 1 ? "sm:mt-10" : undefined} />)}
        </div>
      );
    case "gallery":
      return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {block.images.map((image, i) => <CaseImageFigure key={i} image={image} frame={i === 0 ? "aspect-[4/5]" : "aspect-square"} className={i === 0 ? "row-span-2 md:row-span-1" : undefined} />)}
        </div>
      );
    case "detail":
      return (
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="relative md:col-span-7"><CaseImageFigure image={block.image} frame="aspect-[3/2]" /></div>
          <div className="md:col-span-5"><DecorativeNote className="rounded-3xl px-5 py-4 text-sm normal-case tracking-normal">{block.note}</DecorativeNote></div>
        </div>
      );
    case "boards":
      return (
        <div className={cn("grid gap-5", boardColumnsClass(block.columns))}>
          {block.images.map((image, i) => {
            const isDefaultGrid = !block.columns || block.columns === 2;
            const lonelyLast = isDefaultGrid && block.images.length % 2 === 1 && i === block.images.length - 1;
            if (block.mockup) {
              return (
                <div key={i} className={lonelyLast ? "sm:col-span-2 sm:mx-auto sm:w-1/2" : undefined}>
                  <MockupBoard image={image} kind={block.mockup} />
                </div>
              );
            }
            return <CaseImageFigure key={i} image={image} natural className={lonelyLast ? "sm:col-span-2 sm:mx-auto sm:w-1/2" : undefined} />;
          })}
        </div>
      );
    case "note":
      return (
        <div className="flex justify-center"><DecorativeNote arrow="left" className="rounded-3xl px-5 py-4 text-sm normal-case tracking-normal">{block.text}</DecorativeNote></div>
      );
  }
}
