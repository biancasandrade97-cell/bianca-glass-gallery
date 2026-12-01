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
  it("shows only real cases without Behance links", () => {
    expect(PROJECTS.map(p => p.id)).toEqual(["dueto"]);
    expect(PROJECTS.every(p => !p.demo && !p.sourceUrl)).toBe(true);
  });

  it("places the real Dueto case first, dated 2026, in Branding & Identidade Visual", () => {
    expect(PROJECTS[0]?.id).toBe("dueto");
    expect(PROJECTS[0]?.year).toBe(2026);
    expect(PROJECTS[0]?.demo).toBe(false);
    expect(PROJECTS[0]?.categories).toEqual(["design-grafico"]);
    expect(PROJECTS.some((project) => project.id === "cafe-ruido")).toBe(false);
  });

  it("keeps Dueto applications 01 through 08 in order without repeating the concept images", () => {
    const dueto = PROJECTS.find((project) => project.id === "dueto");
    expect(dueto).toBeDefined();
    const applications = dueto?.sections.find((section) => section.kind === "aplicacoes");
    const images = applications?.blocks.flatMap((block) => block.type === "image" ? [block.image] : []) ?? [];
    expect(images).toHaveLength(8);
    expect(images.map((image) => image.src.split("/").at(-1))).toEqual(
      Array.from({ length: 8 }, (_, i) => `dueto-05-aplicacao-${String(i + 1).padStart(2, "0")}.png`),
    );
    const allImages = dueto?.sections.flatMap((section) => section.blocks.flatMap((block) =>
      block.type === "image" ? [block.image] : block.type === "pair" ? block.images : []
    )) ?? [];
    expect(allImages).toHaveLength(15);
    expect(new Set(allImages.map((image) => image.src)).size).toBe(15);
    expect(allImages.every((image) => image.fit === "contain")).toBe(true);
  });

  it("highlights only real projects on the Home, with Dueto among them", () => {
    expect(FEATURED_PROJECTS.length).toBeGreaterThan(0);
    expect(FEATURED_PROJECTS.map((project) => project.id)).toContain("dueto");
    expect(FEATURED_PROJECTS.every((project) => project.demo === false)).toBe(true);
  });

  it("'Todos' restores the full list and a category only keeps its projects", () => {
    expect(filterProjects(PROJECTS, ALL_FILTER)).toHaveLength(PROJECTS.length);
    const branding = filterProjects(PROJECTS, "design-grafico");
    expect(branding.length).toBeGreaterThan(0);
    expect(filterProjects(PROJECTS, "design-digital")).toHaveLength(0);
    expect(branding.every((p) => p.categories.includes("design-grafico"))).toBe(true);
  });

  it("single case navigation has no neighbors", () => {
    const neighbors = getCaseNeighbors(PROJECTS, PROJECTS[0]!.id);
    expect(neighbors.prev).toBeNull();
    expect(neighbors.next).toBeNull();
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

  it("gives every animated cover a GIF source and a static poster for reduced motion", () => {
    const animated = PROJECTS.filter((p) => p.thumbnail.animated);
    for (const project of animated) {
      expect(project.thumbnail.src).toMatch(/\.gif$/);
      expect(project.thumbnail.poster).toMatch(/^\/__l5e\/assets-v1\//);
      expect(project.thumbnail.poster).not.toBe(project.thumbnail.src);
      expect(coverSrc(project.thumbnail, true)).toBe(project.thumbnail.poster);
      expect(coverSrc(project.thumbnail, false)).toBe(project.thumbnail.src);
      expect(coverSrc(project.thumbnail, null)).toBe(project.thumbnail.src);
    }
  });
});
