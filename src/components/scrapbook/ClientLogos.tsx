import logoDasa from "@/assets/brands/logo-dasa.png.asset.json";
import logoBoticario from "@/assets/brands/logo-grupo-boticario.png.asset.json";
import logoIfood from "@/assets/brands/logo-ifood.png.asset.json";
import logoHeineken from "@/assets/brands/logo-heineken.png.asset.json";
import logoBmg from "@/assets/brands/logo-banco-bmg.png.asset.json";
import logoMercadoPago from "@/assets/brands/logo-mercado-pago.png.asset.json";
import logoSamsung from "@/assets/brands/logo-samsung.png.asset.json";
import logoSantander from "@/assets/brands/logo-santander.png.asset.json";
import logoV4Company from "@/assets/brands/logo-v4-company.png.asset.json";

/**
 * Logos oficiais dos clientes da seção "Algumas marcas com que já trabalhei",
 * enviados pela Bianca e servidos como imagens (não recolorir).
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
