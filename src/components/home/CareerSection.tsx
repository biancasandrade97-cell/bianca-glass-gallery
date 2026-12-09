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
        "grid grid-cols-[96px_1fr] gap-4 border-t border-border py-5 sm:gap-8",
        compact ? "sm:grid-cols-[110px_1fr]" : "sm:grid-cols-[150px_1fr] sm:py-6",
      )}
    >
      <Field
        value={item.period}
        placeholder="ano"
        className="pt-1 text-sm font-light tabular-nums text-muted-foreground sm:text-base"
      />
      <div className="min-w-0">
        <Field
          value={item.org}
          placeholder="empresa"
          className={cn(
            "block font-medium leading-tight text-foreground",
            compact ? "text-xl" : "text-xl sm:text-[1.65rem]",
          )}
        />
        <Field
          value={item.role}
          placeholder="cargo"
          className="mt-1.5 block text-[0.95rem] font-light text-muted-foreground sm:text-base"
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
        className="relative mx-auto max-w-none px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
      >
        <Reveal>
          <SectionHeading
            number="03"
            kicker="CARREIRA"
            id="trajetoria-title"
            title="Trajetória & formação"
            className="mb-10"
          />
          <div className="glass grid gap-14 rounded-[32px] p-7 sm:p-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16 lg:p-14">
            <div>
              <p className="meta mb-5 text-sun">Onde atuei</p>
              <ul className="border-b border-border">
                {visible(EXPERIENCE).map((item, i) => (
                  <Row key={i} item={item} />
                ))}
              </ul>
            </div>
            <div className="flex flex-col lg:sticky lg:top-28 lg:self-start">
              <p className="meta mb-5 text-electric">Onde estudei</p>
              <ul className="border-b border-border">
                {visible(EDUCATION).map((item, i) => (
                  <Row key={i} item={item} compact />
                ))}
              </ul>
              <dl className="flex gap-10 pt-10">
                {CAREER_FACTS.map((fact, i) => (
                  <div key={fact.label}>
                    <dd
                      className={cn(
                        "font-display text-6xl",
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
