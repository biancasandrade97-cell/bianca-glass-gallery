import logoDasa from "@/assets/brands/logo-dasa-branco.png.asset.json";
import logoBoticario from "@/assets/brands/logo-grupo-boticario-branco.png.asset.json";
import logoIfood from "@/assets/brands/logo-ifood-branco.png.asset.json";
import logoHeineken from "@/assets/brands/logo-heineken-branco.png.asset.json";
import logoBmg from "@/assets/brands/logo-banco-bmg-branco.png.asset.json";
import logoMercadoPago from "@/assets/brands/logo-mercado-pago-branco-v2.png.asset.json";
import logoSamsung from "@/assets/brands/logo-samsung-branco.png.asset.json";
import logoSantander from "@/assets/brands/logo-santander-branco.png.asset.json";
import logoV4Company from "@/assets/brands/logo-v4-company-branco.png.asset.json";

/**
 * Logos oficiais dos clientes da seção "Algumas marcas com que já trabalhei",
 * em versão PNG branca com fundo transparente.
 */
export type ClientName =
  | "mercado-pago"
  | "boticario"
  | "samsung"
  | "ifood"
  | "heineken"
  | "dasa"
  | "santander"
  | "bmg"
  | "v4-company";

const CLIENT_LOGOS: Record<ClientName, { src: string; label: string }> = {
  "mercado-pago": { src: logoMercadoPago.url, label: "Mercado Pago" },
  boticario: { src: logoBoticario.url, label: "Grupo Boticário" },
  samsung: { src: logoSamsung.url, label: "Samsung" },
  ifood: { src: logoIfood.url, label: "iFood" },
  heineken: { src: logoHeineken.url, label: "Heineken" },
  dasa: { src: logoDasa.url, label: "Dasa" },
  santander: { src: logoSantander.url, label: "Santander" },
  bmg: { src: logoBmg.url, label: "Banco Bmg" },
  "v4-company": { src: logoV4Company.url, label: "V4 Company" },
};

export function ClientLogo({ name, className = "" }: { name: ClientName; className?: string }) {
  const logo = CLIENT_LOGOS[name];
  return (
    <img
      src={logo.src}
      alt={`Logo ${logo.label}`}
      loading="lazy"
      decoding="async"
      className={`h-7 w-auto max-w-full object-contain ${className}`}
    />
  );
}
