import { CAREER_FACTS, EDUCATION, EXPERIENCE, type CareerItem } from "@/data/career";
import { SectionHeading } from "@/components/scrapbook/SectionHeading";
import { BrandSymbol } from "@/components/scrapbook/BrandSymbol";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/** Campo vazio vira placeholder visível no editor/preview, nunca um dado inventado. No site publicado, some. */
const SHOW_PLACEHOLDERS = import.meta.env.DEV;

function Field({
  value,
  placeholder,
  className,
}: {
  value: string;
  placeholder: string;
  className?: string;
}) {
  if (value) return <span className={className}>{value}</span>;
  return SHOW_PLACEHOLDERS ? (
    <span className={cn(className, "opacity-45")}>[{placeholder}]</span>
  ) : null;
}

const visible = (items: CareerItem[]) =>
  SHOW_PLACEHOLDERS ? items : items.filter((item) => item.org);

/** Linha editorial: ano numa coluna estreita, empresa em destaque, cargo em tom suave. */
function Row({ item, compact }: { item: CareerItem; compact?: boolean }) {
  return (
    <li
      className={cn(
        "grid grid-cols-[88px_1fr] items-baseline gap-4 border-t border-border py-3 sm:gap-6",
        compact ? "sm:grid-cols-[100px_1fr]" : "sm:grid-cols-[120px_1fr] sm:py-3.5",
      )}
    >
      <Field
        value={item.period}
        placeholder="ano"
        className="text-sm font-light tabular-nums text-muted-foreground"
      />
      <div className="min-w-0">
        <Field
          value={item.org}
          placeholder="empresa"
          className={cn(
            "block font-medium leading-tight text-foreground",
            compact ? "text-lg" : "text-lg sm:text-xl",
          )}
        />
        <Field
          value={item.role}
          placeholder="cargo"
          className="mt-0.5 block text-sm font-light text-muted-foreground"
        />
      </div>
    </li>
  );
}

export function CareerSection() {
  return (
    <div className="relative">
      <BrandSymbol
        name="ziguezague"
        tone="bubblegum"
        className="absolute -right-6 top-6 hidden w-32 md:block"
      />
      <section
        aria-labelledby="trajetoria-title"
        className="relative mx-auto max-w-none px-4 py-12 sm:px-6 lg:px-10 lg:py-14"
      >
        <Reveal>
          <SectionHeading
            number="03"
            kicker="CARREIRA"
            id="trajetoria-title"
            title="Trajetória & formação"
            className="mb-8"
          />
          <div className="glass grid gap-10 rounded-[32px] p-6 sm:p-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14 lg:p-10">
            <div>
              <p className="meta mb-3 text-sun">Onde atuei</p>
              <ul className="border-b border-border">
                {visible(EXPERIENCE).map((item, i) => (
                  <Row key={i} item={item} />
                ))}
              </ul>
            </div>
            <div className="flex flex-col lg:sticky lg:top-28 lg:self-start">
              <p className="meta mb-3 text-electric">Onde estudei</p>
              <ul className="border-b border-border">
                {visible(EDUCATION).map((item, i) => (
                  <Row key={i} item={item} compact />
                ))}
              </ul>
              <dl className="flex gap-10 pt-8">
                {CAREER_FACTS.map((fact, i) => (
                  <div key={fact.label}>
                    <dd
                      className={cn(
                        "font-display text-5xl",
                        i === 0 ? "text-sun" : "text-electric",
                      )}
                    >
                      {fact.value}
                    </dd>
                    <dt className="meta mt-2 text-muted-foreground">{fact.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
