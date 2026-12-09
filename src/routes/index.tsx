import { createFileRoute } from "@tanstack/react-router";

import { site } from "@/config/site";
import { HeroCollage } from "@/components/home/HeroCollage";
import { AboutSection } from "@/components/home/AboutSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FloatingSymbols } from "@/components/home/FloatingSymbols";
import { CategoryShortcuts } from "@/components/home/CategoryShortcuts";
import { WorkStrip } from "@/components/home/WorkStrip";
import { CareerSection } from "@/components/home/CareerSection";
import { HomeContact } from "@/components/home/HomeContact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.brand} — Ideias que ganham forma` },
      {
        name: "description",
        content: "Portfólio multidisciplinar de branding, identidade visual, design gráfico, direção de arte e design digital.",
      },
      { property: "og:title", content: `${site.brand} — Ideias que ganham forma` },
      {
        property: "og:description",
        content: "Portfólio multidisciplinar de branding, identidade visual, design gráfico, direção de arte e design digital.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative">
      <FloatingSymbols />
      <div className="relative z-10">
        <HeroCollage />
        <CategoryShortcuts />
        <FeaturedProjects />
        <WorkStrip />
        <AboutSection />
        <CareerSection />
        <HomeContact />
      </div>
    </div>
  );
}
