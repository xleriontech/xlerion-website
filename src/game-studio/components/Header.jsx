import {useEffect, useState } from "react";
import {useGame } from '../context/GameContext';
import {HEADER_NAV, NAV, SOCIALS } from '../data/content';
import {Icon, LiveDot, RollText, XMark, pad } from './ui';
import {scrollToId, useScrollLock } from '../lib/hooks';
import {cn } from '../utils/cn';

/** Floating glass pill (loumi) that hides on scroll down + indexed full-screen menu (miscstudio). */
export function Header() {const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { openWishlist, wishlisted, sfx } = useGame();

  useEffect(() => {let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - last;
        if (Math.abs(delta) > 8) {
          setHidden(delta > 0 && y > 320);
          last = y;
        }
      });
    };
    window.addEventListener("scroll", onScroll, {passive: true });
    return () => {window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (id) => {const wasOpen = open;
    setOpen(false);
    sfx("click");
    window.setTimeout(() => scrollToId(id), wasOpen ? 420 : 0);
  };

  const toggle = () => {sfx(open ? "close" : "open");
    setOpen((o) => !o);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#00e9fa] focus:px-4 focus:py-2 focus:text-[#0c0c0e]"
      >
        Saltar al contenido
      </a>
      <header
        className={cn(
          "fixed inset-x-3 top-3 z-[60] mx-auto max-w-5xl transition-[translate,opacity] duration-500 ease-out-expo md:top-4",
          hidden && !open ? "-translate-y-[160%] opacity-0" : "translate-y-0 opacity-100",
        )}
      >
        <div className="glass flex h-14 items-center justify-between rounded-full pl-4 pr-1.5 md:pl-5">
          <button onClick={() => go("top")} className="group flex items-center gap-2.5" aria-label="XLERION, volver al inicio">
            <XMark className="size-6 text-[#00e9fa] transition-transform duration-700 ease-out-expo group-hover:rotate-90" />
            <span className="text-[15px] font-semibold tracking-[-0.03em]">XLERION</span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
            {HEADER_NAV.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className="group text-sm text-white/65 transition-colors hover:text-white">
                <RollText hoverClass="text-[#00e9fa]">{n.label}</RollText>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href="/"
              className="flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white"
              aria-label="Volver a Xlerion"
              title="Volver a Xlerion"
            >
              <span aria-hidden="true">←</span>
              <span className="hidden sm:inline">Xlerion</span>
            </a>
            <button
              onClick={() => openWishlist()}
              className="hidden h-11 items-center gap-2 rounded-full bg-[#00e9fa] px-4 text-sm font-medium text-[#0c0c0e] transition-colors hover:bg-white sm:flex"
            >
              <Icon.heart className={cn("size-4", wishlisted && "fill-current")} />
              {wishlisted ? "En tu lista" : "Lista de deseos"}
            </button>
            <button
              onClick={toggle}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex h-11 items-center gap-3 rounded-full pl-3 pr-1.5 text-sm text-white/80 transition-colors hover:text-white"
            >
              <span className="hidden sm:inline">{open ? "Cerrar" : "Menú"}</span>
              <span className="relative flex size-8 items-center justify-center rounded-full bg-white/10">
                <span className={cn("absolute h-px w-3.5 bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[3px]")} />
                <span className={cn("absolute h-px w-3.5 bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[3px]")} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onNavigate={go} onClose={() => setOpen(false)} />
    </>
  );
}

function MenuOverlay({open, onNavigate, onClose }) {const [hover, setHover] = useState(2);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navegación principal"
      inert={!open}
      className={cn(
        "surface-void fixed inset-0 z-[55] overflow-y-auto bg-[var(--canvas)] transition-[clip-path] duration-700 ease-in-out-cubic",
        open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
      )}
    >
      <div className="dots absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="shell relative grid min-h-full grid-cols-12 grid-rows-[1fr_auto] gap-x-6 gap-y-8 pb-8 pt-24 md:pt-28">
        <nav className="col-span-12 flex flex-col justify-center lg:col-span-7" aria-label="Secciones">
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1">
            {NAV.map((n, i) => (
              <li
                key={n.id}
                className={cn("transition-all duration-700 ease-out-expo", open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")}
                style={{ transitionDelay: open ? `${140 + i * 35}ms` : "0ms" }}
              >
                <button
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onClick={() => onNavigate(n.id)}
                  className="group flex w-full items-baseline gap-4 py-0.5 text-left"
                >
                  <span className={cn("w-7 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] transition-colors", hover === i ? "text-[#00e9fa]" : "text-[var(--ink-soft)]")}>{pad(i + 1)}</span>
                  <span
                    className={cn(
                      "text-[clamp(1.5rem,4.1vh,3.1rem)] font-medium leading-[1.08] tracking-[-0.04em] transition-colors duration-300",
                      hover === i ? "text-[var(--ink)]" : "text-[var(--ink)]/40",
                    )}
                  >
                    {n.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative col-span-5 hidden min-h-[420px] overflow-hidden rounded-[1.5rem] lg:block">
          {NAV.map((n, i) => (
            <img
              key={n.id}
              src={n.image}
              alt=""
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out-expo",
                hover === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
              )}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8">
            <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-white/60">
              {pad(hover + 1)} / {pad(NAV.length)}
            </p>
            <p className="mt-2 text-2xl font-medium tracking-tight text-white">{NAV[hover]?.desc}</p>
          </div>
        </div>

        <div className="col-span-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-6 text-sm text-[var(--ink-soft)]">
          <span className="flex items-center gap-2">
            <LiveDot /> Contratando · {14} vacantes abiertas
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            {SOCIALS.slice(0, 4).map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-[#00e9fa]">
                {s.name}
              </a>
            ))}
            <a href="mailto:hola@xlerion.com.co" className="text-[var(--ink)] transition-colors hover:text-[#00e9fa]">
              hola@xlerion.com.co
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
