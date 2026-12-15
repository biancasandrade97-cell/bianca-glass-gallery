import type { ReactNode } from "react";
import coolveticaUrl from "@/assets/projects/anduno/Coolvetica Rg.otf?url";

import type { CaseBlock } from "@/data/types";
import { cn } from "@/lib/utils";
import { DecorativeNote } from "@/components/scrapbook/DecorativeNote";
import { CaseImageFigure } from "./CaseImageFigure";
import { CaseVideoFigure } from "./CaseVideoFigure";
import { CaseVimeoPortraits } from "./CaseVimeoPortraits";
import { CaseBrandSheet } from "./CaseBrandSheet";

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
      return <CaseVideoFigure video={block.video} natural={block.natural} />;
    case "video-grid":
      return (
        <div className="overflow-x-auto"><div className={cn("grid items-start gap-5", block.columns === 5 ? "grid-cols-5 min-w-[720px]" : block.columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2")}>
          {block.videos.map((video) => <CaseVideoFigure key={video.src} video={video} frame={video.width === video.height ? "aspect-square" : "aspect-[16/9]"} natural={block.natural || (video.width === 720 && video.height === 900)} />)}
        </div></div>
      );
    case "instagram-posts":
      return <details className="glass rounded-3xl p-4"><summary className="cursor-pointer font-medium">Ver publicações originais no Instagram ({block.posts.length})</summary><div className="mt-5 grid items-start gap-4 sm:grid-cols-2">{block.posts.map(code => <div key={code} className="min-w-0"><iframe title={`Publicação Instagram ${code}`} src={`https://www.instagram.com/p/${code}/embed/`} loading="lazy" className="w-full rounded-xl border-0" height={540} /><a className="mt-2 block text-sm underline" href={`https://www.instagram.com/p/${code}/`} target="_blank" rel="noopener noreferrer">Abrir publicação original ↗</a></div>)}</div></details>;
    case "youtube-video":
      return <div><iframe title="Vídeo publicado no YouTube" src={`https://www.youtube-nocookie.com/embed/${block.videoId}`} loading="lazy" className="aspect-video w-full rounded-3xl border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /><a className="glass mt-3 flex w-full items-center gap-2 rounded-3xl p-4 font-medium transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2" href={`https://www.youtube.com/watch?v=${block.videoId}`} target="_blank" rel="noopener noreferrer"><span aria-hidden>▸</span><span>Ver vídeo original no YouTube ↗</span></a></div>;
    case "youtube-playlist":
      return <div><iframe title="Vídeos publicados — playlist YouTube" src={`https://www.youtube-nocookie.com/embed/videoseries?list=${block.playlist}`} loading="lazy" className="aspect-video w-full rounded-3xl border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /><a className="glass mt-3 flex w-full items-center gap-2 rounded-3xl p-4 font-medium transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2" href={`https://www.youtube.com/playlist?list=${block.playlist}`} target="_blank" rel="noopener noreferrer"><span aria-hidden>▸</span><span>Ver playlist completa no YouTube ↗</span></a></div>;
    case "vimeo-portraits":
      return <CaseVimeoPortraits videos={block.videos} />;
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
        <div className={cn("grid items-start gap-5", block.columns === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : block.columns === 3 ? "grid-cols-1 sm:grid-cols-3" : "sm:grid-cols-2")}>
          {block.images.map((image, i) => {
            const lonelyLast = !block.columns && block.images.length % 2 === 1 && i === block.images.length - 1;
            if (block.mockup) return (
              <div key={i} className="min-w-0 rounded-[22px] border border-white/15 bg-white/5 p-2 shadow-lift sm:p-3">
                <CaseImageFigure image={image} natural />
                {block.mockup === "feed" && <div className="flex gap-1.5 px-1 pt-3" aria-hidden>
                  {[0, 1, 2].map((dot) => <span key={dot} className="size-2.5 rounded-full border border-white/80" />)}
                </div>}
              </div>
            );
            return <CaseImageFigure key={i} image={image} natural={!block.frame} frame={block.frame === "square" ? "aspect-square" : undefined} className={lonelyLast ? "sm:col-span-2 sm:mx-auto sm:w-1/2" : undefined} />;
          })}
        </div>
      );
    case "anduno-specimens":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <style>{`@font-face { font-family: "Anduno Coolvetica"; src: url("${coolveticaUrl}") format("opentype"); font-style: normal; font-weight: 400; font-display: swap; }`}</style>
          {block.fonts.map(font => {
            const primary = font.name === "Coolvetica";
            const family = primary ? '"Anduno Coolvetica", Arial, sans-serif' : '"TAN Tangkiwood Display", Impact, sans-serif';
            return (
              <div key={font.name} className="glass rounded-3xl border border-border p-6 sm:p-8">
                <p className="meta text-muted-foreground">{font.role}</p>
                <p className="mt-5 break-words text-4xl sm:text-5xl" style={{fontFamily: family, fontWeight: primary ? 400 : 700, fontSynthesis: primary ? "none" : undefined}}>{font.sample}</p>
                <p className="mt-6 text-sm font-medium">{font.name}{primary ? " Regular" : ""}</p>
                <p className="mt-2 break-all text-sm text-muted-foreground" style={{fontFamily: family, fontWeight: 400, fontSynthesis: primary ? "none" : undefined}}>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br/>abcdefghijklmnopqrstuvwxyz<br/>0123456789</p>
              </div>
            );
          })}
        </div>
      );
    case "icon-grid":
      return <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">{block.items.map(item => <div key={item.label} className="min-w-0"><div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-[#fdfdfd] ring-1 ring-inset ring-border"><svg role="img" aria-label={item.label} viewBox={`${item.x} ${item.y} ${item.w} ${item.h}`} className="h-[84%] w-[84%]"><image href={block.src} width="960" height="540" /></svg></div><span className="meta mt-2 block text-center text-muted-foreground">{item.label}</span></div>)}</div>;
    case "brand":
      return <CaseBrandSheet palette={block.palette} fonts={block.fonts} compact={block.compact} />;
    case "social":
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {block.images.map((image, i) => <CaseImageFigure key={i} image={image} frame="aspect-[4/5]" />)}
        </div>
      );
    case "note":
      return (
        <div className="flex justify-center"><DecorativeNote arrow="left" className="rounded-3xl px-5 py-4 text-sm normal-case tracking-normal">{block.text}</DecorativeNote></div>
      );
  }
}
