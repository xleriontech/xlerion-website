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
      <Prologue />
      <Features />
      <Gallery />
      <Editions />
    </section>
  );
}

function Landing() {const ref = useRef(null);
  const p = useScrollProgress(ref, "through");
  const { openTrailer } = useGame();

  return (
    <div ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <img
        src={IMG.aetherfallKey}
        alt="Arte clave de TOTAL DARKNESS: un mundo en ruinas bajo una presencia oscura"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{ transform: `scale(${1.16 - p * 0.14}) translate3d(0, ${(p - 0.5) * -5}%, 0)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-[var(--canvas)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />

      <div className="shell relative flex h-full flex-col justify-between pb-8 pt-24 md:pb-10 md:pt-28">
        <div className="flex items-start justify-between gap-4">
          <Overline index="02" className="text-white/75 [&_span:first-child]:text-white">
            Juego destacado · Próximamente
          </Overline>
          <span className="rounded-md border border-white/40 px-2 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] text-white/80">PROYECTO</span>
        </div>

        <button
          onClick={openTrailer}
          data-cursor="Play"
          aria-label="Ver el tráiler de TOTAL DARKNESS"
          className="group absolute left-1/2 top-[44%] grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center md:size-40"
        >
          <span className="pointer-events-none absolute left-1/2 top-1/2 h-[280%] w-[280%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <span className="absolute inset-0 rounded-full" style={{background:'radial-gradient(circle, rgba(0,233,250,0.28) 0%, rgba(0,233,250,0.10) 22%, rgba(0,0,0,0) 62%)'}} />
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
              <g className="animate-spin-slow" style={{transformOrigin:'100px 100px'}}>
                {Array.from({length:24}).map((_,i)=>{const a=(i*15)*Math.PI/180; const long=i%3===0; const r1=34; const r2=long?96:76; const x1=100+Math.cos(a)*r1; const y1=100+Math.sin(a)*r1; const x2=100+Math.cos(a)*r2; const y2=100+Math.sin(a)*r2; return <line key={'r'+i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={long?'#00e9fa':'#ffffff'} strokeWidth={long?2.2:1} strokeLinecap="round" opacity={long?0.95:0.35} />;})}
              </g>
              <g className="animate-pulse" style={{transformOrigin:'100px 100px'}}>
                {Array.from({length:12}).map((_,i)=>{const a=(i*30+7.5)*Math.PI/180; const r1=40; const r2=88; const x1=100+Math.cos(a)*r1; const y1=100+Math.sin(a)*r1; const x2=100+Math.cos(a)*r2; const y2=100+Math.sin(a)*r2; return <line key={'p'+i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />;})}
              </g>
            </svg>
          </span>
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
          <span className="relative grid size-16 place-items-center rounded-full bg-[#00e9fa] text-[#0c0c0e] shadow-[0_0_40px_rgba(0,233,250,0.55),0_0_90px_rgba(0,233,250,0.25)] transition-transform duration-500 ease-out-expo group-hover:scale-110 md:size-20">
            <Icon.play className="size-6 translate-x-0.5" />
          </span>
        </button>

        <div>
          <p className="max-w-xl text-[clamp(1.6rem,1rem_+_2vw,3rem)] font-medium leading-none tracking-[-0.035em] text-white">
            Todo fin tiene un <Em className="pr-1 text-[#ffb547]">principio.</Em>
          </p>
          <h2 className="-ml-[0.04em] mt-3 text-[clamp(3.3rem,14.4vw,16.5rem)] font-semibold leading-[0.8] tracking-[-0.065em] text-white">TOTAL DARKNESS</h2>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 text-white/85">
              {["En desarrollo", "Bogotá, Colombia", "Universo narrativo"].map((x) => (
                <PlatformChip key={x}>{x}</PlatformChip>
              ))}
            </div>
            <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.14em] text-white/70">Prólogo · Xlerion Game Studio</span>
          </div>
        </div>
      </div>

      <span className="absolute bottom-0 left-0 hidden h-28 w-28 border-l border-t border-white/35 md:block" aria-hidden="true" />
      <span className="absolute bottom-0 right-0 hidden h-28 w-28 border-r border-t border-white/35 md:block" aria-hidden="true" />
    </div>
  );
}

function Intro() {const { openTrailer, openWishlist, wishlisted } = useGame();
  return (
    <div className="shell grid grid-cols-12 gap-x-6 gap-y-12 py-24 md:py-36">
      <div className="col-span-12 lg:col-span-6">
        <Overline>TOTAL DARKNESS · El proyecto</Overline>
        <SectionTitle className="mt-8" lead="Una historia donde la memoria" soft="también es campo de batalla." />
      </div>
      <div className="col-span-12 flex flex-col gap-6 text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-5 lg:col-start-8 lg:pt-14">
        <Reveal>
          <p>
            Total Darkness nace como un universo narrativo en desarrollo desde Bogotá, Colombia. Su prólogo abre una grieta entre guerra, origen y destino: una historia donde cada elección deja huella.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-xl font-medium leading-snug tracking-tight text-[var(--ink)]">
            No es solo oscuridad. Es la pregunta de qué queda cuando todo parece terminar.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <p className="max-w-lg text-lg leading-relaxed text-[var(--ink-soft)] md:text-xl">
            El relato conecta la bitácora de Adamu, la caída de Dilmun y el surgimiento de Xlerion en una misma línea: el fin como comienzo.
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
            label={wishlisted ? "En tu lista" : "Quiero seguir este proyecto"}
            caption="Total Darkness · en desarrollo"
            onClick={() => openWishlist()}
            icon={<Icon.heart className={cn("size-4", wishlisted && "fill-current")} />}
          />
          <Button variant="secondary" label="Ver tráiler" caption="Prólogo / teaser" onClick={openTrailer} icon={<Icon.play className="size-3.5" />} cursor="Play" />
        </Reveal>
      </div>
    </div>
  );
}

function Prologue() {
  return (
    <div className="border-t border-[var(--rule)]">
      <div className="shell py-20 md:py-28">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <Overline index="02" className="mb-5">Prólogo</Overline>
              <h3 className="text-[clamp(2rem,1.4rem_+_2vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">Cada fin tiene <Em className="text-[#00e9fa]">un comienzo.</Em></h3>
              <p className="mt-5 text-[var(--ink-soft)] leading-relaxed">Bitácora M840927 — Adamu</p>
            </div>
            <div className="lg:col-span-8 space-y-5 text-[15px] md:text-lg leading-relaxed text-[var(--ink-soft)]">
              <p className="text-[var(--ink)]/90 italic">"A lo largo de mi vida, he escuchado relatos que, en su momento, solo imaginaba de manera literal... Ahora comprendo que, entre esos relatos, había algo más: un mensaje velado, una verdad que siempre estuvo ahí, esperando ser reconocido."</p>
              <p>El sonido de la guerra retumba en el aire. Lo que alguna vez fue hogar, ahora no es más que ceniza. Entre máquinas, memoria y desesperación, Adamu presencia el intento de reconstruir el código origen: <span className="text-[var(--ink)]">Tiamatu Enuma / Génesis</span>.</p>
              <p>Más atrás en el tiempo, Dilmun fue equilibrio. Adapa y Ninhursag recibieron la prueba más peligrosa: el libre albedrío. El amor nació, la duda se filtró y una elección quebró el pacto de los dioses.</p>
              <p>La caída no fue solo castigo: fue el inicio de una nueva era. De la sombra de la ambición humana emergió una presencia silenciosa. Su nombre fue <span className="text-[#00e9fa]">Xlerion</span>.</p>
              <p className="text-[var(--ink)] font-medium">Porque en cada fin... siempre hay un comienzo.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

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
          <SectionTitle size="md" lead="Prólogo" soft="de un universo en oscuridad." />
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
  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback((dir) => {setLightbox((i) => {
      const n = i === null ? lastRef.current : (i + dir + GALLERY.length) % GALLERY.length;
      lastRef.current = n;
      return n;
    });
  }, []);

  useEffect(() => {if (lightbox !== null) lastRef.current = lightbox;
  }, [lightbox]);
  useEffect(() => {if (lightbox === null) return;
    const onKey = (e) => {if (e.key === "ArrowRight") {e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") {e.preventDefault(); step(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, step]);

  const shown = GALLERY[lightbox ?? lastRef.current] ?? GALLERY[0];
  return (
    <div className="border-t border-[var(--rule)] bg-[#e6e7e3]">
      <div className="shell py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <SectionTitle size="md" lead="Escenas" soft="del prólogo." />
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-[var(--ink-soft)] md:block">Fragmentos visuales y narrativos del universo de Total Darkness.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {GALLERY.map((shot, i) => (
            <Reveal key={shot.title} delay={i * 90} className={cn(i === 0 && "col-span-2")}>
              <button
                onClick={() => {lastRef.current = i; setLightbox(i); }}
                className="group relative block w-full overflow-hidden bg-[#c8cac5]"
                data-cursor="Abrir"
                aria-label={`Abrir imagen: ${shot.alt}`}>
                <img
                  src={shot.img}
                  alt={shot.alt}
                  loading="lazy"
                  className={cn(
                    "w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03] group-focus-visible:scale-[1.03]",
                    i === 0 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[4/3]",
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-left text-white md:p-6">
                  <div>
                    <p className="text-lg font-medium tracking-tight md:text-2xl">{shot.title}</p>
                    <p className="mt-1 text-sm text-white/75">{shot.caption}</p>
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-white/30 px-3 py-1.5 text-xs backdrop-blur-md md:inline-flex">{pad(i + 1)} / {pad(GALLERY.length)}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={lightbox !== null} onClose={close} className="max-w-6xl" label="Galería de TOTAL DARKNESS">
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

function Editions() {const { openWishlist } = useGame();
  return (
    <div className="border-t border-[var(--rule)]">
      <div className="shell py-20 md:py-32">
        <div className="mb-12 grid gap-8 md:mb-16 lg:grid-cols-12">
          <SectionTitle className="lg:col-span-5" lead="Sigue el" soft="desarrollo." />
          <p className="max-w-md self-end text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-4 lg:col-start-8">
            Total Darkness está en construcción. Si quieres seguir el proyecto, deja tu interés y te avisamos cuando haya novedades.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {EDITIONS.map((ed, i) => (
            <Reveal key={ed.id} delay={i * 100}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[1.5rem] border p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1 md:p-8",
                  ed.featured ? "border-transparent bg-[#0c0c0e] text-[#f1f0ea]" : "border-[var(--rule)] bg-[var(--panel)]",
                )}
              >
                {ed.featured && <span className="absolute right-6 top-6 rounded-full bg-[#00e9fa] px-3 py-1 text-xs font-medium text-[#0c0c0e]">Proyecto</span>}
                <p className={cn("font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em]", ed.featured ? "text-[#a8a7a1]" : "text-[var(--ink-soft)]")}>{ed.name}</p>
                <p className="mt-4 text-4xl font-semibold tracking-[-0.04em]">{ed.price}</p>
                <p className={cn("mt-3 text-sm leading-relaxed", ed.featured ? "text-[#b8b8b2]" : "text-[var(--ink-soft)]")}>{ed.desc}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-3 border-t pt-6 text-sm" style={{ borderColor: ed.featured ? "rgba(241,240,234,0.15)" : undefined }}>
                  {ed.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Icon.check className={cn("mt-0.5 size-4 shrink-0", ed.featured ? "text-[#00e9fa]" : "text-[var(--ink-soft)]")} />
                      <span className={ed.featured ? "text-[#e6e5df]" : "text-[var(--ink)]"}>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openWishlist()}
                  className={cn(
                    "mt-8 w-full rounded-full px-5 py-4 text-sm font-medium transition-colors duration-300",
                    ed.featured ? "bg-[#00e9fa] text-[#0c0c0e] hover:bg-white" : "border border-[var(--rule)] text-[var(--ink)] hover:border-[#0c0c0e] hover:bg-[#0c0c0e] hover:text-[#00e9fa]",
                  )}
                >
                  Seguir proyecto
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
