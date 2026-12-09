import { PROJECTS } from "@/data/projects";
import type { CaseImage } from "@/data/types";

const PER_PROJECT = 4;

/** Capa (quadro fixo) + primeiras imagens de cada case, intercaladas entre os projetos. */
function stripImages(): CaseImage[] {
  const perProject = PROJECTS.map((p) => {
    const cover: CaseImage = {
      ...p.thumbnail,
      src: p.thumbnail.poster ?? p.thumbnail.src,
      animated: false,
    };
    const blocks = p.sections.flatMap((s) => s.blocks);
    const images = blocks.flatMap((b) =>
      b.type === "image" || b.type === "detail"
        ? [b.image]
        : b.type === "pair" || b.type === "gallery"
          ? b.images
          : [],
    );
    return [cover, ...images].slice(0, PER_PROJECT);
  });
  const out: CaseImage[] = [];
  for (let i = 0; i < PER_PROJECT; i++)
    for (const list of perProject) if (list[i]) out.push(list[i]!);
  return out;
}

const IMAGES = stripImages();

/** Faixa de trabalhos em loop contínuo; pausa no hover e fica parada com movimento reduzido. */
export function WorkStrip() {
  if (IMAGES.length === 0) return null;
  const row = (hidden?: boolean) => (
    <ul
      className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
      aria-hidden={hidden || undefined}
    >
      {IMAGES.map((image, i) => (
        <li
          key={`${image.src}-${i}`}
          className="glass h-44 flex-none overflow-hidden rounded-[22px] p-1 sm:h-56"
        >
          <img
            src={image.src}
            alt={hidden ? "" : image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            style={{ aspectRatio: `${Math.min(Math.max(image.width / image.height, 0.8), 1.6)}` }}
            className="h-full w-auto rounded-[18px] object-cover"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Trabalhos em destaque"
      className="ticker-fade group relative overflow-hidden py-10 lg:py-14"
    >
      <div className="flex w-max animate-[marquee_70s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
    </section>
  );
}
