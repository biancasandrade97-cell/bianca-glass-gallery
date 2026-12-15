import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { site } from "@/config/site";
import { coverSrc } from "@/lib/cover";
import { PROJECTS, FEATURED_PROJECTS } from "@/data/projects";
import {
  ALL_FILTER,
  CASES_ROWS,
  FEATURED_ROWS,
  computeMosaicLayout,
  filterProjects,
  getCaseNeighbors,
} from "@/lib/projects";

describe("portfolio rules", () => {
  it("shows only the real portfolio cases", () => {
    const dasaFiles = import.meta.glob("/src/assets/projects/dasa/*.{webp,mp4}");
    const expected = ["dueto", "torresmofest", "la-serenissima", "kim", "espro", "anduno"];
    const requiredDasa = ["00-capa.webp", "00-poster.webp", "00-motion.mp4", "1-v2.webp", "1-v4.webp", "1-v6.webp", "1-v8.webp", "2-v2.webp", "2-v4.webp", "2-v6.webp", "2-v8.webp", "3-v1.webp", "3-v3.webp", "3-v5.webp", "3-v7.webp", "4-v2.webp", "4-v3.webp", "4-v4.webp", "4-v5.webp", "4-v6.webp", "4-v7.webp", "4-v8.webp"];
    if (requiredDasa.every(name => "/src/assets/projects/dasa/" + name in dasaFiles)) expected.push("dasa");
    expected.push("mac-yox1000");
    expect(PROJECTS.slice(0, expected.length).map((p) => p.id)).toEqual(expected);
    expect(new Set(PROJECTS.map((p) => p.id)).size).toBe(PROJECTS.length);
    expect(PROJECTS.every((p) => p.demo === false)).toBe(true);
  });

  it("preserves Espro campaign imagery and credits", () => {
    const project = PROJECTS.find(p => p.id === "espro")!;
    expect(project.year).toBe(2024);
    expect(project.thumbnail.fit).toBe("cover");
    expect(project.credits.some(c => c.value === "Brivia")).toBe(true);
    const images = project.sections.flatMap(s => s.blocks.flatMap(b => b.type === "boards" ? b.images : b.type === "image" ? [b.image] : []));
    expect(images).toHaveLength(26);
    expect(new Set([project.thumbnail.src, project.hero!.src, ...images.map(i => i.src)]).size).toBe(28);
    expect(images.every(i => i.fit === "contain")).toBe(true);
    expect(project.cta?.href).toBe("/contato");
  });

  it("shows only the selected cases from the original portfolio", () => {
    const macIndex = PROJECTS.findIndex((project) => project.id === "mac-yox1000");
    expect(macIndex).toBeGreaterThan(0);
    const portfolio = PROJECTS.slice(macIndex + 1);
    expect(portfolio.map((project) => project.id)).toEqual([
      "feira-no-click",
      "claro-festival-do-japao",
      "claro-gpsp",
      "clarotv-senna",
      "kitano",
      "rio-vermelho-manual-de-marca",
    ]);
    expect(new Set(portfolio.map((project) => project.thumbnail.src)).size).toBe(6);
    for (const project of portfolio) {
      expect(project).not.toHaveProperty("sourceUrl");
      expect(project.thumbnail.src).toMatch(/^\/__l5e\/assets-v1\//);
    }

    const kitano = portfolio.find((project) => project.id === "kitano")!;
    expect(kitano.sections.map((section) => section.title)).toEqual(["Kitano Reserva", "Kitano Churrasquear"]);
    expect(kitano.thumbnail.src).toContain("188566051.webp");
    expect(kitano.sections[1]?.blocks).toEqual(expect.arrayContaining([
      expect.objectContaining({
        type: "image",
        image: expect.objectContaining({ src: expect.stringContaining("188561879.webp") }),
      }),
    ]));
  });

  it("places the real Dueto case first, dated 2026, in Branding & Identidade Visual", () => {
    expect(PROJECTS[0]?.id).toBe("dueto");
    expect(PROJECTS[0]?.year).toBe(2026);
    expect(PROJECTS[0]?.demo).toBe(false);
    expect(PROJECTS[0]?.categories).toEqual(["design-grafico"]);
    expect(PROJECTS.some((project) => project.id === "cafe-ruido")).toBe(false);
  });

  it("keeps the 11 updated Dueto applications in order without repeating the concept images", () => {
    const dueto = PROJECTS.find((project) => project.id === "dueto");
    expect(dueto).toBeDefined();
    const applications = dueto?.sections.find((section) => section.kind === "aplicacoes");
    const images = applications?.blocks.flatMap((block) => block.type === "image" ? [block.image] : []) ?? [];
    expect(images).toHaveLength(11);
    expect(images.map((image) => image.src.split("/").at(-1)?.slice(0, 2))).toEqual(
      ["01", "02", "03", "06", "07", "08", "09", "10", "11", "12", "13"],
    );
    const allImages = dueto?.sections.flatMap((section) => section.blocks.flatMap((block) =>
      block.type === "image" ? [block.image] : block.type === "pair" ? block.images : []
    )) ?? [];
    expect(allImages).toHaveLength(14);
    expect(new Set(allImages.map((image) => image.src)).size).toBe(14);
    expect(allImages.every((image) => image.fit === "contain")).toBe(true);
  });

  it("highlights only real projects on the Home, with Dueto among them", () => {
    expect(FEATURED_PROJECTS.length).toBeGreaterThan(0);
    expect(FEATURED_PROJECTS.map((project) => project.id)).toContain("dueto");
    expect(FEATURED_PROJECTS.every((project) => project.demo === false)).toBe(true);
  });

  it("'Todos' restores the full list and a category only keeps its projects", () => {
    expect(filterProjects(PROJECTS, ALL_FILTER)).toHaveLength(PROJECTS.length);
    const branding = filterProjects(PROJECTS, "branding");
    expect(branding.length).toBeGreaterThan(0);
    expect(branding.length).toBeLessThan(PROJECTS.length);
    expect(branding.every((p) => p.categories.includes("branding"))).toBe(true);
  });

  it("prev/next inside the modal stays within the filtered list", () => {
    const list = filterProjects(PROJECTS, "design-grafico");
    const first = getCaseNeighbors(list, list[0]!.id);
    expect(first.prev).toBeNull();
    expect(first.next?.id).toBe(list[1]!.id);
    const last = getCaseNeighbors(list, list[list.length - 1]!.id);
    expect(last.next).toBeNull();
    expect(list.map((p) => p.id)).toContain(last.prev?.id);
  });

  it("every desktop mosaic row fills exactly 12 columns, for any project count", () => {
    for (const rows of [CASES_ROWS, FEATURED_ROWS]) {
      for (let n = 1; n <= 30; n++) {
        const slots = computeMosaicLayout(n, rows);
        expect(slots).toHaveLength(n);
        let sum = 0;
        for (const s of slots) {
          if (s.ratio !== null && sum !== 0) throw new Error(`row did not close at ${n}`);
          sum += s.span;
          if (sum === 12) sum = 0;
        }
        expect(sum).toBe(0);
      }
    }
  });

  it("contact channels are LinkedIn and WhatsApp — no Instagram, no Behance, no e-mail headline", () => {
    expect(site.socials.map((s) => s.label)).toEqual(["LinkedIn", "WhatsApp"]);
    expect(site.socials.find((s) => s.label === "LinkedIn")?.href).toBe("https://www.linkedin.com/in/biandrade/");
    expect(site.socials.find((s) => s.label === "WhatsApp")?.href).toBe("https://wa.me/5511952855624");
  });

  it("the About contact row has a working e-mail address", () => {
    expect(site.email).toBe("bianca.sandrade97@gmail.com");
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
  });

  it("has exactly the three pages /, /cases and /contato", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of ["/", "/cases", "/contato"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
    }
    expect(router.matchRoutes("/cases/marca-solar").at(-1)?.routeId).not.toBe("/cases/$slug");
  });

  it("preserves the TorresmoFest narrative, brand sheet, social grid, test boards and contact CTA", () => {
    const project = PROJECTS.find((p) => p.id === "torresmofest")!;
    expect(project.hero?.fit).toBe("contain");
    const blocks = project.sections.flatMap((s) => s.blocks);
    expect(blocks.some((b) => b.type === "brand")).toBe(true);
    const social = blocks.find((b) => b.type === "social");
    if (social?.type === "social") expect(social.images.length % 3).toBe(0);
    expect(project.sections.map((s) => s.kind)).toEqual(["contexto", "conceito", "processo", "aplicacoes", "resultado"]);
    const boards = project.appendix?.flatMap((s) => s.blocks).find((b) => b.type === "boards");
    expect(boards?.type).toBe("boards");
    if (boards?.type === "boards") expect(boards.images).toHaveLength(5);
    expect(project.cta?.href).toBe("/contato");
  });

  it("gives every animated cover a GIF or animated WebP source and a static poster for reduced motion", () => {
    const animated = PROJECTS.filter((p) => p.thumbnail.animated);
    expect(animated.map((p) => p.id)).not.toContain("selo-vinil");
    for (const project of animated) {
      expect(project.thumbnail.src).toMatch(/\.(gif|webp)$/);
      expect(project.thumbnail.poster).toMatch(/\.(webp|jpg)$|^\/__l5e\/assets-v1\//);
      expect(project.thumbnail.poster).not.toBe(project.thumbnail.src);
      expect(coverSrc(project.thumbnail, true)).toBe(project.thumbnail.poster);
      expect(coverSrc(project.thumbnail, false)).toBe(project.thumbnail.src);
      expect(coverSrc(project.thumbnail, null)).toBe(project.thumbnail.src);
    }
  });
});
