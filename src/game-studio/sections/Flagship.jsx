import {useCallback, useEffect, useRef, useState } from "react";
import {useGame } from '../context/GameContext';
import {AETHER_FACTS, EDITIONS, FEATURES, GALLERY, IMG } from '../data/content';
import {useScrollProgress } from '../lib/hooks';
import {Button, Counter, Dots, Em, Icon, Modal, Overline, PlatformChip, Reveal, SectionTitle, pad } from '../components/ui';
import {cn } from '../utils/cn';

export function Flagship() {return (
    <section id="aetherfall" data-section="aetherfall" className="surface-void relative bg-[var(--canvas)]">
      <Landing />
      <Intro />
      <Features />
      <Gallery />
      <Editions />
    </section>
  );
}

/* vensaone landing: full-bleed key art, giant type, "scroll to explore" */
function Landing() {const ref = useRef(null);
  const p = useScrollProgress(ref, "through");
  const { openTrailer } = useGame();

  return (
    <div ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <img
        src={IMG.aetherfallKey}
        alt="Arte clave de AETHERFALL: Vael contempla un continente de islas flotantes sobre un mar de nubes"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{ transform: `scale(${1.16 - p * 0.14}) translate3d(0, ${(p - 0.5) * -5}%, 0)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void/85 via-void/5 to-void" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/40 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="grain" />
      </div>

      <div className="shell relative flex h-full flex-col justify-between pb-8 pt-24 md:pb-10 md:pt-28">
        <div className="flex items-start justify-between gap-4">
          <Overline index="02" className="text-white/75 [&_span:first-child]:text-white">
            Juego destacado · Próximamente
          </Overline>
          <span className="rounded-md border border-white/40 px-2 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] text-white/80">PEGI 16</span>
        </div>

        <button
          onClick={openTrailer}
          data-cursor="Play"
          aria-label="Ver el tráiler de AETHERFALL"
          className="group absolute left-1/2 top-[44%] grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center md:size-40"
        >
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow text-white" aria-hidden="true">
            <defs>
              <path id="trailer-ring" d="M60,60 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
            </defs>
            <text className="fill-current font-['JetBrains_Mono',ui-monospace,monospace] text-[8px] uppercase">
              <textPath href="#trailer-ring" textLength="300" lengthAdjust="spacing">
                Ver tráiler · Ver tráiler · Ver tráiler ·
              </textPath>
            </text>
          </svg>
          <span className="grid size-16 place-items-center rounded-full bg-[#00e9fa] text-[#0c0c0e] shadow-[0_0_40px_rgba(0,233,250,0.45)] transition-transform duration-500 ease-out-expo group-hover:scale-110 md:size-20">
            <Icon.play className="size-6 translate-x-0.5" />
          </span>
        </button>

        <div>
          <p className="max-w-xl text-[clamp(1.6rem,1rem_+_2vw,3rem)] font-medium leading-none tracking-[-0.035em] text-white">
            La caída es solo el <Em className="pr-1 text-[#ffb547]">comienzo.</Em>
          </p>
          <h2 className="-ml-[0.04em] mt-3 text-[clamp(3.3rem,14.4vw,16.5rem)] font-semibold leading-[0.8] tracking-[-0.065em] text-white">AETHERFALL</h2>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 text-white/85">
              {["PS5", "Xbox Series X|S", "PC", "20 · 05 · 2027"].map((x) => (
                <PlatformChip key={x}>{x}</PlatformChip>
              ))}
            </div>
            <p className="text-right font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase leading-relaxed tracking-[0.14em] text-white">
              Desliza
              <br />
              <span className="text-white/60">Para explorar el mundo</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Intro() {const { openTrailer, openWishlist, wishlisted } = useGame();
  return (
    <div className="shell grid grid-cols-12 gap-x-6 gap-y-12 py-24 md:py-36">
      <div className="col-span-12 lg:col-span-6">
        <Overline>AETHERFALL — El proyecto</Overline>
        <SectionTitle className="mt-8" lead="Imagina un mundo donde caer" soft="es la única forma de avanzar." />
      </div>
      <div className="col-span-12 flex flex-col gap-6 text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-5 lg:col-start-8 lg:pt-14">
        <Reveal>
          <p>
            Un continente se desmorona sobre un océano de nubes. Tú eres <span className="text-[var(--ink)]">Vael, la última Cartógrafa del cielo</span>, y cada isla que
            cae se lleva consigo una parte del mapa del mundo.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-xl font-medium leading-snug tracking-tight text-[var(--ink)]">
            64 km² de cielo abierto, siete facciones y una sola pregunta: ¿qué harías si el suelo dejara de existir?
          </p>
        </Reveal>
        <Reveal delay={140}>
          <p>
            Desarrollado con XLR Engine 4, es nuestro proyecto más ambicioso: un RPG de acción en mundo abierto sin pantallas de carga, donde la verticalidad es
            la mecánica central.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <dl className="grid grid-cols-2 border-t border-[var(--rule)] text-base">
            {AETHER_FACTS.map((f, i) => (
              <div key={f.k} className={cn("border-b border-[var(--rule)] py-4", i % 2 === 1 && "border-l border-[var(--rule)] pl-4")}>
                <dt className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{f.k}</dt>
                <dd className="mt-1 text-[var(--ink)]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={220} className="flex flex-wrap gap-3 pt-2">
          <Button
            label={wishlisted ? "En tu lista de deseos" : "Añadir a lista de deseos"}
            caption="Steam · PlayStation · Xbox"
            onClick={() => openWishlist()}
            icon={<Icon.heart className={cn("size-4", wishlisted && "fill-current")} />}
          />
          <Button variant="secondary" label="Ver tráiler" caption="Tráiler de anuncio · 2:14" onClick={openTrailer} icon={<Icon.play className="size-3.5" />} cursor="Play" />
        </Reveal>
      </div>
    </div>
  );
}

/* vensaone features: dashed grid, accent bar, 01 / 08 counter, scaled dots on mobile */
function Features() {const [active, setActive] = useState(0);
  const scroller = useRef(null);

  const onScroll = () => {
    const el = scroller.current;
    if (!el || window.innerWidth >= 768) return;
    const first = el.firstElementChild ?? null;
    if (!first) return;
    setActive(Math.min(FEATURES.length - 1, Math.round(el.scrollLeft / (first.offsetWidth + 16))));
  };
  const goTo = (i) => {const el = scroller.current;
    const first = el?.firstElementChild ?? null;
    if (!el || !first) return;
    el.scrollTo({ left: i * (first.offsetWidth + 16), behavior: "smooth" });
    setActive(i);
  };

  return (
    <div className="border-t border-[var(--rule)]">
      <div className="shell py-20 md:py-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <SectionTitle size="md" lead="Ocho razones" soft="para mirar hacia arriba." />
          <div className="flex items-center gap-3">
            <Counter current={active + 1} total={FEATURES.length} />
            <Dots className="md:hidden" count={FEATURES.length} active={active} onSelect={goTo} />
          </div>
        </div>
        <div
          ref={scroller}
          onScroll={onScroll}
          className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] md:mx-0 md:grid md:grid-cols-2 md:gap-0 md:overflow-visible md:px-0 lg:grid-cols-4"
        >
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              onMouseEnter={() => setActive(i)}
              className="relative flex min-h-[240px] w-[80%] shrink-0 snap-start flex-col justify-between gap-10 border border-dashed border-[var(--rule)] p-6 md:-ml-px md:-mt-px md:min-h-[280px] md:w-auto md:p-8">
              <span
                className={cn(
                  "absolute left-0 top-0 h-full w-[3px] origin-top bg-[#00e9fa] transition-transform duration-500 ease-out-expo",
                  active === i ? "scale-y-100" : "scale-y-0",
                )}
              />
              <div className="flex items-center justify-between font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em] text-[var(--ink-soft)]">
                <span className={active === i ? "text-[#00e9fa]" : ""}>{pad(i + 1)}</span>
                <span>{f.tag}</span>
              </div>
              <div>
                <h3 className="text-[clamp(1.4rem,1.1rem_+_0.8vw,1.9rem)] font-medium leading-tight tracking-[-0.03em]">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--ink-soft)]">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function Gallery() {const [lightbox, setLightbox] = useState(null);
  const [active, setActive] = useState(0);
  const lastRef = useRef(0);
  const scroller = useRef(null);
  const { sfx } = useGame();
  if (lightbox !== null) lastRef.current = lightbox;
  const shown = GALLERY[lightbox ?? lastRef.current];

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback((d) => setLightbox((i) => (i === null ? null : (i + d + GALLERY.length) % GALLERY.length)), []);

  useEffect(() => {if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, step]);

  const onScroll = () => {const el = scroller.current;
    if (!el || window.innerWidth >= 768) return;
    const first = el.firstElementChild ?? null;
    if (first) setActive(Math.min(GALLERY.length - 1, Math.round(el.scrollLeft / (first.offsetWidth + 16))));
  };

  return (
    <div className="border-t border-[var(--rule)]">
      <div className="shell py-20 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-5xl text-[clamp(2.2rem,1.3rem_+_3.4vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            Un mundo que <Em className="text-[#00e9fa]">eleva</Em> la mirada.{" "}
            <span className="text-[var(--ink-soft)]">
              Y la <Em className="text-[#00e9fa]">ambición.</Em>
            </span>
          </p>
          <div className="flex items-center gap-3 md:hidden">
            <Counter current={active + 1} total={GALLERY.length} />
            <Dots count={GALLERY.length} active={active} />
          </div>
        </div>
        <div
          ref={scroller}
          onScroll={onScroll}
          className="no-scrollbar -mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] md:mx-0 md:mt-20 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
        >
          {GALLERY.map((g, i) => (
            <figure key={g.title} className={cn("w-[82%] shrink-0 snap-start md:w-auto", i === 1 && "md:mt-24", i === 2 && "md:mt-12")}>
              <button
                onClick={() => {
                  sfx("open");
                  setLightbox(i);
                }}
                data-cursor="Ampliar"
                className="group block w-full overflow-hidden rounded-[1.25rem]"
                aria-label={`Ampliar: ${g.title}`}
              >
                <img src={g.img} alt={g.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]" />
              </button>
              <figcaption className="mt-4 flex gap-4 text-[15px] leading-snug">
                <span className="pt-0.5 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-[var(--ink-soft)]">{pad(i + 1)}</span>
                <span>
                  <span className="font-medium text-[var(--ink)]">{g.title}</span> <span className="text-[var(--ink-soft)]">{g.caption}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Modal open={lightbox !== null} onClose={close} className="max-w-6xl" label="Galería de AETHERFALL">
        <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-black text-white">
          <div className="relative">
            <img src={shown.img} alt={shown.alt} className="max-h-[74svh] w-full object-contain" />
            <button onClick={close} className="glass absolute right-4 top-4 grid size-10 place-items-center rounded-full" aria-label="Cerrar galería">
              <Icon.close />
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <p className="text-sm">
              <span className="font-medium">{shown.title}</span> <span className="text-white/55">{shown.caption}</span>
            </p>
            <div className="flex items-center gap-3">
              <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-white/60">
                {pad((lightbox ?? lastRef.current) + 1)} / {pad(GALLERY.length)}
              </span>
              <button onClick={() => step(-1)} className="grid size-10 place-items-center rounded-full border border-white/20 hover:bg-white/10" aria-label="Anterior">
                <Icon.chevronLeft />
              </button>
              <button onClick={() => step(1)} className="grid size-10 place-items-center rounded-full border border-white/20 hover:bg-white/10" aria-label="Siguiente">
                <Icon.chevronRight />
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

/* miscstudio pricing → AAA editions */
function Editions() {const { openWishlist } = useGame();
  return (
    <div className="border-t border-[var(--rule)]">
      <div className="shell py-20 md:py-32">
        <div className="mb-12 grid gap-8 md:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline>Ediciones · Reserva</Overline>
            <SectionTitle className="mt-6" lead="Elige tu edición." soft="Despega el primer día." />
          </div>
          <p className="self-end text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-4 lg:col-start-9">
            Un precio cerrado por edición. Reserva hoy y llévate el planeador «Ala de Ceniza». Puedes cancelar cuando quieras antes del lanzamiento.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {EDITIONS.map((ed, i) => (
            <Reveal key={ed.id} delay={i * 90} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[1.5rem] border p-7 md:p-9",
                  ed.featured ? "surface-volt border-transparent bg-[var(--canvas)]" : "border-[var(--rule)] bg-[var(--panel)]",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-medium tracking-tight">{ed.name}</h3>
                  {ed.featured && <span className="rounded-full bg-[#0c0c0e] px-3 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.12em] text-[#00e9fa]">Más popular</span>}
                </div>
                <p className="mt-6 text-[clamp(2.6rem,2rem_+_1.6vw,3.6rem)] font-medium leading-none tracking-[-0.05em]">{ed.price}</p>
                <p className="mt-4 text-[var(--ink-soft)]">{ed.desc}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-[var(--rule)] pt-6">
                  {ed.includes.map((it) => (
                    <li key={it} className="flex gap-3">
                      <Icon.check className={cn("mt-0.5 size-4 shrink-0", ed.featured ? "text-[#0c0c0e]" : "text-[#00e9fa]")} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <Button className="mt-8 w-full" variant={ed.featured ? "dark" : "secondary"} label={`Reservar ${ed.name}`} caption="Elige plataforma" onClick={() => openWishlist(ed.name)} />
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
          Precios recomendados con IVA. El contenido puede variar según plataforma y región.
        </p>
      </div>
    </div>
  );
}
