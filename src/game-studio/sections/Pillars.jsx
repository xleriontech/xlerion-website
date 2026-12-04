import {useEffect, useState } from "react";
import {ENGINE_FEATURES, ENGINE_STATS, IMG, PILLARS, TOOLS } from '../data/content';
import {useInView } from '../lib/hooks';
import {LiveDot, Marquee, Overline, Reveal, SectionTitle, XMark, pad } from '../components/ui';
import {cn } from '../utils/cn';

const AVATARS = [
  {n: "LM", cls: "bg-[#0c0c0e] text-[#00e9fa]" },
  {n: "AK", cls: "bg-[#7b5cff] text-white" },
  {n: "SR", cls: "bg-[#ff5a36] text-[#0c0c0e]" },
  {n: "JT", cls: "bg-[#f1f0ea] text-[#0c0c0e]" },
];

/* miscstudio "Approach": numbered cards + the "one team" card */
export function Pillars() {return (
    <section id="pilares" data-section="pilares" className="surface-void dots relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Overline index="04">Nuestro enfoque</Overline>
            <SectionTitle className="mt-8" lead="Cada píxel importa." soft="Cada segundo de juego, también." sheen />
          </div>
          <p className="self-end text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-5 lg:col-start-8">
            Diseñamos en papel, prototipamos en días y pulimos durante meses. El mismo equipo de principio a fin, para que nada se pierda por el camino.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <article className="flex h-full flex-col justify-between gap-12 rounded-[1.5rem] bg-[#00e9fa] p-7 text-[#0c0c0e] md:p-9">
              <div className="flex -space-x-3">
                {AVATARS.map((a) => (
                  <span key={a.n} className={cn("grid size-14 place-items-center rounded-full border-2 border-[#00e9fa] font-['JetBrains_Mono',ui-monospace,monospace] text-sm font-semibold", a.cls)}>
                    {a.n}
                  </span>
                ))}
                <span className="grid size-14 place-items-center rounded-full border-2 border-[#00e9fa] bg-[#0c0c0e] font-['JetBrains_Mono',ui-monospace,monospace] text-xs text-[#00e9fa]">+136</span>
              </div>
              <div>
                <h3 className="text-[clamp(2rem,1.4rem_+_1.6vw,3rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                  Un equipo.
                  <br />
                  <span className="text-[#0c0c0e]/55">Del primer boceto al último parche.</span>
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-[#0c0c0e]/70">
                  Sin externalizar el alma del juego. Quien diseña una mecánica es quien la pule, la lanza y la parchea. Y nuestros directores responden en
                  Discord cada viernes.
                </p>
              </div>
            </article>
          </Reveal>

          {PILLARS.map((p, i) => (
            <Reveal key={p.lead} delay={i * 80} className="h-full">
              <article className="group flex h-full min-h-[300px] flex-col justify-between gap-8 rounded-[1.5rem] border border-[var(--rule)] bg-[var(--panel)] p-7 transition-colors duration-500 hover:border-[#00e9fa]/40 md:p-9">
                <div className="flex items-center justify-between">
                  <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-[var(--ink-soft)]">{pad(i + 1)}</span>
                  <XMark className="size-5 text-[var(--ink-soft)] transition-all duration-700 ease-out-expo group-hover:rotate-90 group-hover:text-[#00e9fa]" />
                </div>
                <div>
                  <h3 className="text-[clamp(1.6rem,1.3rem_+_0.9vw,2.2rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                    {p.lead}
                    <br />
                    <span className="text-[var(--ink-soft)]">{p.soft}</span>
                  </h3>
                  <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">{p.desc}</p>
                  <p className="mt-6 border-t border-[var(--rule)] pt-4 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em] text-[#00e9fa]">{p.stat}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Proprietary engine (Remedy/Guerrilla-style tech page) + miscstudio "The tools" */
export function Tech() {const [ref, inView] = useInView({ once: false, threshold: 0.2 });
  const [tel, setTel] = useState({ fps: 60, ms: 8.3, calls: 12480, stream: 2.1 });

  useEffect(() => {if (!inView) return;
    const id = window.setInterval(
      () =>
        setTel({
          fps: Math.round(58 + Math.random() * 4),
          ms: Math.round((7.9 + Math.random() * 0.8) * 10) / 10,
          calls: Math.round(12000 + Math.random() * 1100),
          stream: Math.round((1.8 + Math.random() * 0.7) * 10) / 10 }),
      700,
    );
    return () => window.clearInterval(id);
  }, [inView]);

  const corners = ["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-l-2 border-b-2", "right-3 bottom-3 border-r-2 border-b-2"];

  return (
    <section id="tecnologia" data-section="tecnologia" className="surface-coal relative overflow-hidden bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Overline index="05">Tecnología</Overline>
            <SectionTitle className="mt-8" lead="XLR Engine 4." soft="La tecnología que no notas." />
            <p className="mt-8 text-lg leading-relaxed text-[var(--ink-soft)]">
              Nuestro motor propietario lleva diez años evolucionando junto a nuestros juegos. Lo diseñamos para una sola cosa: que nada se interponga entre el
              jugador y el mundo.
            </p>
            <ul className="mt-10 border-t border-[var(--rule)]">
              {ENGINE_FEATURES.map((f, i) => (
                <li key={f.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-[var(--rule)] py-5">
                  <span className="pt-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-[#00e9fa]">{pad(i + 1)}</span>
                  <div>
                    <p className="font-medium tracking-tight">{f.title}</p>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div ref={ref} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--rule)]">
              <img
                src={IMG.engine}
                alt="Visualización de XLR Engine: un valle en malla de alambre que se convierte en paisaje fotorrealista"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover md:aspect-[16/11]"
              />
              <div className="pointer-events-none absolute inset-0 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-white">
                {corners.map((c) => (
                  <span key={c} className={cn("absolute size-6 border-[#00e9fa]", c)} />
                ))}
                <div className="absolute left-6 top-6 md:left-8 md:top-8">
                  <p className="text-white/70">XLR Engine 4.2 · Visor</p>
                  <p className="mt-1 text-[#00e9fa]">Escena: Cielos Rotos / Sector 07</p>
                </div>
                <div className="absolute right-6 top-6 flex items-center gap-2 md:right-8 md:top-8">
                  <LiveDot color="bg-[#ff5a36]" /> En directo
                </div>
                <div className="absolute bottom-6 left-6 space-y-1 rounded-lg bg-black/60 p-3 backdrop-blur md:bottom-8 md:left-8">
                  <p>
                    FPS <span className="tabular-nums text-[#00e9fa]">{tel.fps}</span>
                  </p>
                  <p>
                    Fotograma <span className="tabular-nums">{tel.ms.toLocaleString("es-ES")} ms</span>
                  </p>
                  <p>
                    Draw calls <span className="tabular-nums">{tel.calls.toLocaleString("es-ES")}</span>
                  </p>
                  <p>
                    Streaming <span className="tabular-nums">{tel.stream.toLocaleString("es-ES")} GB/s</span>
                  </p>
                  <p>
                    RT GI <span className="text-[#00e9fa]">ON</span>
                  </p>
                </div>
                <div className="absolute bottom-6 right-6 hidden text-right sm:block md:bottom-8 md:right-8">
                  <p className="text-white/70">Malla</p>
                  <p>→ Render final</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid border-y border-[var(--rule)] sm:grid-cols-3">
          {ENGINE_STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className={cn("py-8 sm:px-8", i > 0 && "border-t border-[var(--rule)] sm:border-l sm:border-t-0", i === 0 && "sm:pl-0")}>
              <p className="text-[clamp(2.6rem,2rem_+_2vw,4.2rem)] font-medium leading-none tracking-[-0.05em]">{s.value}</p>
              <p className="mt-3 text-[var(--ink-soft)]">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--rule)] py-12 md:py-16">
        <div className="shell mb-8 flex flex-wrap items-end justify-between gap-4">
          <p className="text-[clamp(1.5rem,1.1rem_+_1.4vw,2.4rem)] font-medium leading-tight tracking-[-0.035em]">
            Las herramientas. <span className="text-[var(--ink-soft)]">Elegidas para el juego, no por la moda.</span>
          </p>
          <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{TOOLS.length} herramientas · 1 motor propio</span>
        </div>
        <Marquee duration={45}>
          {TOOLS.map((t) => (
            <span key={t} className="flex items-center gap-8 px-4 text-[clamp(2rem,1.2rem_+_3vw,4.5rem)] font-medium tracking-[-0.045em]">
              <span className={t === "XLR Engine" ? "text-[#00e9fa]" : ""}>{t}</span>
              <XMark className="size-5 text-[var(--ink-soft)]" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
