import {useEffect, useRef, useState } from "react";
import {PROCESS } from '../data/content';
import {Em, Overline, SectionTitle, pad } from '../components/ui';
import {cn } from '../utils/cn';

/* miscstudio "From first call to launch": sticky 01 / 05 step indicator */
export function Process() {const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(Number((en.target).dataset.index));
        });
      },
      {rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i) => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section id="proceso" data-section="proceso" className="surface-paper relative bg-[var(--canvas)]">
      <div className="shell grid gap-12 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Overline index="06">Cómo hacemos juegos</Overline>
            <SectionTitle className="mt-8" size="md" lead="De la primera idea" soft="al día del lanzamiento." />
            <p className="mt-8 max-w-md text-lg leading-relaxed text-[var(--ink-soft)]">
              Cinco fases, cada una con una pregunta que hay que responder antes de pasar a la siguiente. Sin atajos.
            </p>
            <div className="mt-10 flex items-end gap-4">
              <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[clamp(3.5rem,2.5rem_+_3vw,6rem)] font-medium leading-none tabular-nums tracking-tight">{pad(active + 1)}</span>
              <span className="pb-2 font-['JetBrains_Mono',ui-monospace,monospace] text-sm text-[var(--ink-soft)]">/ {pad(PROCESS.length)}</span>
            </div>
            <div className="mt-6 h-[2px] w-full max-w-md bg-rule">
              <div className="h-full bg-[var(--ink)] transition-[width] duration-700 ease-out-expo" style={{ width: `${((active + 1) / PROCESS.length) * 100}%` }} />
            </div>
            <ol className="mt-6 hidden space-y-1 lg:block">
              {PROCESS.map((s, i) => (
                <li key={s.title}>
                  <button onClick={() => goTo(i)} className={cn("flex items-center gap-3 py-1 text-left transition-colors", active === i ? "text-[var(--ink)]" : "text-[var(--ink-soft)] hover:text-[var(--ink)]/80")}>
                    <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px]">{pad(i + 1)}</span>
                    <span className="text-lg tracking-tight">{s.title}</span>
                    <span className={cn("h-px bg-current transition-all duration-500", active === i ? "w-8" : "w-0")} />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
          {PROCESS.map((s, i) => (
            <article
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              className={cn(
                "rounded-[1.5rem] border border-[var(--rule)] bg-[var(--panel)] p-7 transition-all duration-500 md:p-8",
                active === i ? "opacity-100 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]" : "opacity-50",
              )}
            >
              <div className="flex items-center justify-between font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                <span>Paso {pad(i + 1)}</span>
                <span>{s.time}</span>
              </div>
              <h3 className="mt-8 text-[clamp(2rem,1.5rem_+_1.6vw,3.2rem)] font-medium leading-none tracking-[-0.045em]">{s.title}</h3>
              <p className="mt-3 text-xl">
                <Em className="text-[#7b5cff]">{s.hook}</Em>
              </p>
              <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">{s.desc}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full border border-[var(--rule)] px-3 py-1.5 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
