import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

import type { CaseVideo } from "@/data/types";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/** Vídeo em moldura de vidro, com poster, controles nativos e legenda. */
export function CaseVideoFigure({
  video,
  className,
  frame = "aspect-[16/9]",
  natural = false,
  layoutId,
}: {
  video: CaseVideo;
  className?: string | undefined;
  frame?: string;
  natural?: boolean;
  layoutId?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  /** Loop silencioso só toca sozinho quando o usuário não pediu menos movimento. */
  const autoplay = Boolean(video.loop) && !reduced;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!autoplay) {
      el.pause();
      return;
    }
    el.muted = true;
    const played = el.play();
    if (played && typeof played.catch === "function") played.catch(() => {});
  }, [autoplay]);

  return (
    <figure className={cn("relative", className)}>
      <motion.div
        layoutId={layoutId}
        transition={{ type: "spring", duration: 0.6, bounce: 0.12 }}
        className={cn("glass relative overflow-hidden rounded-[24px]", !natural && frame)}
        style={natural ? { aspectRatio: `${video.width} / ${video.height}` } : undefined}
      >
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          width={video.width}
          height={video.height}
          aria-label={video.alt}
          controls
          playsInline
          preload="metadata"
          {...(video.loop ? { loop: true, muted: true } : {})}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute inset-0 rounded-[23px] ring-1 ring-inset ring-border" aria-hidden />
      </motion.div>
      {video.caption && (
        <figcaption className="meta mt-3 flex items-center gap-2 text-muted-foreground">
          <span className="inline-block h-px w-6 bg-sun" aria-hidden />
          {video.caption}
        </figcaption>
      )}
    </figure>
  );
}
