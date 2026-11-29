import { createFileRoute } from "@tanstack/react-router";

import { site } from "@/config/site";
import { ContactSection } from "@/components/contact/ContactSection";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: `Contato — ${site.brand}` },
      { name: "description", content: "Tem uma ideia? Vamos criar algo juntos. E-mail e links profissionais." },
      { property: "og:title", content: `Contato — ${site.brand}` },
      { property: "og:description", content: "Tem uma ideia? Vamos criar algo juntos. E-mail e links profissionais." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactSection,
});
