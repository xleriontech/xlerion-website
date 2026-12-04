import {PUB_STATS, PUB_STEPS, PUB_TIERS } from '../data/content';
import {requestContact } from '../lib/hooks';
import {Button, CountUp, Em, Icon, Overline, Reveal, SectionTitle, pad } from '../components/ui';
import {cn } from '../utils/cn';

const STAT_CLS = [
  "",
  "border-l border-[var(--rule)] pl-6",
  "border-t border-[var(--rule)] lg:border-t-0 lg:border-l lg:pl-6",
  "border-t border-l border-[var(--rule)] pl-6 lg:border-t-0",
];

/* Devolver / Annapurna-style indie publishing arm, with miscstudio's 3-tier pricing */
export function Publishing() {return (
    <section id="publishing" data-section="publishing" className="surface-paper relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline index="12">XLERION Publishing</Overline>
            <SectionTitle className="mt-8" lead="Tu juego, nuestra aceleradora." soft="Impulsamos estudios independientes." />
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
              Financiamos, portamos, localizamos y lanzamos juegos de estudios pequeños con grandes ideas. Y tú conservas el 100 % de tu propiedad intelectual.
            </p>
            <div>
              <Button variant="dark" label="Enviar tu pitch" caption="Respuesta en 14 días" onClick={() => requestContact("publishing")} />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 border-y border-[var(--rule)] lg:grid-cols-4">
          {PUB_STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className={cn("py-8 pr-4", STAT_CLS[i])}>
              <p className="text-[clamp(2.8rem,2rem_+_2.4vw,4.8rem)] font-medium leading-none tracking-[-0.05em]">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[var(--ink-soft)]">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {PUB_TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90} className="h-full">
              <article className={cn("flex h-full flex-col rounded-[1.5rem] border p-7 md:p-9", t.featured ? "surface-void border-transparent bg-[var(--canvas)]" : "border-[var(--rule)] bg-[var(--panel)]")}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Programa {pad(i + 1)}</p>
                    <h3 className="mt-2 text-3xl font-medium tracking-[-0.04em]">{t.name}</h3>
                  </div>
                  {t.featured && <span className="rounded-full bg-[#00e9fa] px-3 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.12em] text-[#0c0c0e]">El más elegido</span>}
                </div>
                <p className="mt-8 text-[clamp(2.2rem,1.8rem_+_1.2vw,3rem)] font-medium leading-none tracking-[-0.05em]">{t.price}</p>
                <p className="mt-4 text-[var(--ink-soft)]">{t.desc}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-[var(--rule)] pt-6">
                  {t.includes.map((x) => (
                    <li key={x} className="flex gap-3">
                      <Icon.check className={cn("mt-0.5 size-4 shrink-0", t.featured ? "text-[#00e9fa]" : "text-[var(--ink)]")} />
                      {x}
                    </li>
                  ))}
                </ul>
                <Button className="mt-8 w-full" variant={t.featured ? "primary" : "secondary"} label={t.cta} onClick={() => requestContact("publishing")} />
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 rounded-[1.5rem] border border-[var(--rule)] p-7 md:p-10">
          <p className="text-[clamp(1.5rem,1.1rem_+_1.4vw,2.4rem)] font-medium tracking-[-0.035em]">
            Cómo funciona. <span className="text-[var(--ink-soft)]">Cuatro pasos, cero letra pequeña.</span>
          </p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PUB_STEPS.map((s, i) => (
              <li key={s.t} className="border-t-2 border-fg pt-5">
                <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-[var(--ink-soft)]">{pad(i + 1)}</span>
                <p className="mt-3 text-xl font-medium tracking-tight">{s.t}</p>
                <p className="mt-2 text-[var(--ink-soft)]">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[var(--ink-soft)]">
            Algunos juegos que hemos publicado: <Em className="text-[var(--ink)]">Moss &amp; Marrow</Em>, <Em className="text-[var(--ink)]">Neon Tidal</Em>,{" "}
            <Em className="text-[var(--ink)]">Paper Comets</Em>, <Em className="text-[var(--ink)]">The Quiet Engine</Em> y 19 más.
          </p>
        </div>
      </div>
    </section>
  );
}
