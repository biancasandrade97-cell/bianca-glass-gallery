import type { CaseVimeoVideo } from "@/data/types";
import { cn } from "@/lib/utils";

export function CaseVimeoPortraits({ videos }: { videos: CaseVimeoVideo[] }) {
  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-4xl gap-5",
        videos.length === 1 && "max-w-xs",
        videos.length === 2 && "max-w-2xl sm:grid-cols-2",
        videos.length === 3 && "sm:grid-cols-3",
      )}
    >
      {videos.map(({ id, hash, title }) => (
        <figure key={id} className="mx-auto w-full max-w-xs min-w-0">
          <iframe
            src={`https://player.vimeo.com/video/${id}?h=${hash}&dnt=1`}
            title={title}
            loading="lazy"
            allow="fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            className="glass block aspect-[9/16] w-full overflow-hidden rounded-[24px]"
          />
          <figcaption className="meta mt-3 text-muted-foreground">{title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
