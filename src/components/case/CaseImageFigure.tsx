import { motion } from "framer-motion";

import type { CaseImage } from "@/data/types";
import { coverSrc } from "@/lib/cover";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/** Image with caption. Zoom + position allow detail crops of one photo. */
export function CaseImageFigure({ image, className, frame = "aspect-[4/3]", layoutId, natural = false }: { image: CaseImage; className?: string | undefined; frame?: string; layoutId?: string; natural?: boolean }) {
  const reduceMotion = usePrefersReducedMotion();
  return (
    <figure className={cn("relative", className)}>
      <motion.div
        {...(layoutId ? { layoutId } : {})}
        transition={{ type: "spring", duration: 0.6, bounce: 0.12 }}
        className={cn("glass relative overflow-hidden rounded-[24px]", natural ? undefined : frame)}
        {...(natural ? { style: { aspectRatio: `${image.width} / ${image.height}` } } : {})}
      >
        <img
          src={coverSrc(image, reduceMotion)}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className={cn("absolute inset-0 h-full w-full", image.fit === "contain" ? "object-contain" : "object-cover")}
          style={{ filter: image.filter, objectPosition: image.position, transform: image.zoom ? `scale(${image.zoom})` : undefined, transformOrigin: image.position ?? "center" }}
        />
        <span className="pointer-events-none absolute inset-0 rounded-[23px] ring-1 ring-inset ring-border" aria-hidden />
      </motion.div>
      {image.caption && (
        <figcaption className="meta mt-3 flex items-center gap-2 text-muted-foreground">
          <span className="inline-block h-px w-6 bg-sun" aria-hidden />
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}
