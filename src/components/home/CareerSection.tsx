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

function Row({ item, wide }: { item: CareerItem; wide?: boolean }) {
  return (
    <li
      className={cn(
        "grid gap-1 border-b border-border py-5 last:border-b-0",
        wide && "sm:grid-cols-[140px_1fr] sm:gap-6",
      )}
    >
      {wide && (
        <Field value={item.period} placeholder="ano" className="meta pt-2 text-muted-foreground" />
      )}
      <div>
        <Field value={item.org} placeholder="empresa" className="block font-display text-3xl" />
        <Field
          value={item.role}
          placeholder="cargo"
          className="mt-1.5 block text-[0.95rem] text-muted-foreground"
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
            kicker="TRAJETÓRIA"
            id="trajetoria-title"
            title="Experiência & formação"
            className="mb-10"
          />
          <div className="glass grid gap-12 rounded-[32px] p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:p-14">
            <div>
              <p className="meta mb-2 text-sun">Experiência</p>
              <ul>
                {visible(EXPERIENCE).map((item, i) => (
                  <Row key={i} item={item} wide />
                ))}
              </ul>
            </div>
            <div className="flex flex-col">
              <p className="meta mb-2 text-electric">Formação</p>
              <ul>
                {visible(EDUCATION).map((item, i) => (
                  <Row key={i} item={item} />
                ))}
              </ul>
              <dl className="mt-auto flex gap-10 pt-10">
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
