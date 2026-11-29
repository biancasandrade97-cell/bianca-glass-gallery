import type { CaseImage } from "@/data/types";
import { cn } from "@/lib/utils";

/** Image with editorial caption. Zoom + position allow detail crops of one photo. */
export function CaseImageFigure({ image, className, frame = "aspect-[4/3]" }: { image: CaseImage; className?: string | undefined; frame?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <div className={cn("relative overflow-hidden rounded-xl border border-ink bg-muted", frame)}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            objectPosition: image.position,
            transform: image.zoom ? `scale(${image.zoom})` : undefined,
            transformOrigin: image.position ?? "center",
          }}
        />
      </div>
      {image.caption && (
        <figcaption className="meta mt-2 flex items-center gap-2 text-muted-foreground">
          <span className="inline-block h-px w-6 bg-ink" aria-hidden />
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}
