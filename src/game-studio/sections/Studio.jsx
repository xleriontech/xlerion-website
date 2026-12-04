import {useEffect, useMemo, useRef, useState } from "react";
import {IMG, MANIFESTO, STATS } from '../data/content';
import {clamp, useInView, useLocalTime } from '../lib/hooks';
import {CountUp, Em, Overline, Reveal, RollText } from '../components/ui';
import {cn } from '../utils/cn';

const VERBS = ["imaginamos", "prototipamos", "pulimos", "escuchamos"];

/** Scroll-linked word reveal (vensaone "The Project" statement + loumi italics). */
function WordReveal({items = MANIFESTO, className }) {const ref = useRef(null);
  const words = useMemo(() => items.flatMap((s) => s.t.split(" ").filter(Boolean).map((w) => ({ w, em: !!s.em }))), [items]);
  const [count, setCount] = useState(0);

  useEffect(() => {let raf = 0;
    const measure = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const travel = vh * 0.45 + r.height * 0.6;
      setCount(Math.round(clamp((start - r.top) / travel) * words.length));
    };
    const on = () => {if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", on, {passive: true });
    window.addEventListener("resize", on);
    return () => {window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [words.length]);

  return (
    <p ref={ref} className={className}>
      {words.map((x, i) => (
        <span
          key={i}
          className={cn("transition-opacity duration-500", i < count ? "opacity-100" : "opacity-[0.13]", x.em && "font-['Instrument_Serif',ui-serif,Georgia,serif] font-normal italic tracking-[-0.01em]")}
        >
          {x.w + " "}
        </span>
      ))}
    </p>
  );
}

export function Studio() {const time = useLocalTime("America/Bogota");
  const [mottoRef, mottoIn] = useInView({ threshold: 0.6 });

  return (
    <section id="estudio" data-section="estudio" className="surface-paper dots relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 flex flex-col gap-8 lg:col-span-3">
            <Overline index="01">El estudio</Overline>
            <Reveal className="hidden lg:block">
              <figure className="overflow-hidden rounded-[1.25rem] bg-[#0c0c0e] text-[#f1f0ea]">
                <img src={IMG.studio} alt="Equipo de XLERION trabajando en la sede de Madrid" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <figcaption className="flex items-center justify-between p-4 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em]">
                  <span>Base · Cundinamarca, CO</span>
                  <span className="text-[#00e9fa]">{time}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <div className="max-w-4xl">
              <WordReveal
                items={MANIFESTO.slice(0, 2)}
                className="text-[clamp(2rem,1.35rem_+_2.2vw,4rem)] font-medium leading-[1.02] tracking-[-0.045em] text-balance"
              />
              <WordReveal
                items={MANIFESTO.slice(2)}
                className="mt-6 max-w-3xl text-[clamp(1.05rem,0.95rem_+_0.55vw,1.5rem)] font-medium leading-[1.45] tracking-[-0.02em] text-ink/65 text-pretty"
              />
            </div>
            <div className="mt-14 grid gap-8 text-lg leading-relaxed text-[var(--ink-soft)] md:grid-cols-2">
              <Reveal>
                <p>
                  Xlerion nace en Cundinamarca, Colombia, como un estudio DeepTech donde software, arte y sistemas interactivos se construyen con el mismo rigor técnico que una operación real.
                </p>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  Desde Colombia diseñamos experiencias digitales, videojuegos y productos tecnológicos con visión global, combinando ingeniería, narrativa y diseño para crear mundos que se sientan vivos.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <Reveal className="mt-24 border-t border-[var(--rule)] pt-10 md:mt-32">
          <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Cómo trabajamos</p>
          <p className="mt-4 text-[clamp(1.6rem,1rem_+_2vw,3rem)] font-medium leading-tight tracking-[-0.035em]">
            Nosotros{" "}
            {VERBS.map((v, i) => (
              <span key={v}>
                <span className="group inline-block cursor-default">
                  <RollText className="pr-[0.12em]" hoverClass="text-[#7b5cff]">
                    <Em>{v}</Em>
                  </RollText>
                </span>
                {i < VERBS.length - 2 ? ", " : i === VERBS.length - 2 ? " y " : ". "}
              </span>
            ))}
            <span className="text-[var(--ink-soft)]">En ese orden, en cada juego.</span>
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 border-t border-[var(--rule)] sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.em}
              delay={i * 80}
              className={cn("border-b border-[var(--rule)] py-8 sm:px-6 lg:border-b-0", i % 2 === 1 && "sm:border-l", i > 0 && "lg:border-l", i === 0 && "sm:pl-0")}
            >
              <p className="text-[clamp(3.5rem,2rem_+_4vw,6rem)] font-medium leading-none tracking-[-0.06em]">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-4 max-w-[17rem] text-[var(--ink-soft)]">
                {s.pre} <Em className="text-[1.15em] text-[var(--ink)]">{s.em}</Em> {s.post}
              </p>
            </Reveal>
          ))}
        </div>

        <p
          ref={mottoRef}
          className={cn(
            "mx-auto mt-24 max-w-5xl text-center text-[clamp(2.2rem,1.2rem_+_4vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.045em] md:mt-32",
            mottoIn && "is-in",
          )}
        >
          Hecho para <Em>jugadores</Em>, no para <span className="strike text-[var(--ink-soft)]">métricas</span>.
        </p>
      </div>
    </section>
  );
}
