import {useEffect, useRef, useState } from "react";
import {ACHIEVEMENTS, LEVELS, SECTION_LABELS, TRACKED_SECTIONS, useGame } from '../context/GameContext';
import {Icon } from './ui';
import {useScrollLock } from '../lib/hooks';
import {cn } from '../utils/cn';

/* ── Scroll = XP bar ─────────────────────────────────────────── */
function TopProgress() {const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]" aria-hidden="true">
      <div ref={ref} className="h-full origin-left bg-[#00e9fa] shadow-[0_0_12px_rgba(0,233,250,0.7)]" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}

function usePastHero() {const [past, setPast] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.getElementById("top");
      setPast(hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.5 : true);
    };
    const on = () => {if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, {passive: true });
    return () => {window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return past;
}

/* ── HUD: level chip + sound equaliser (appears once the barrier breaks) ── */
function Hud() {const { level, rank, xp, levelProgress, nextLevelXp, unlocked, setCabinetOpen, sound, toggleSound, xpPops, booted } = useGame();
  const past = usePastHero();
  const show = booted && past;
  const count = Object.keys(unlocked).length;

  return (
    <>
      <div
        className={cn(
          "fixed bottom-4 left-4 z-40 transition-all duration-700 ease-out-expo",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <div className="pointer-events-none absolute bottom-full left-2 mb-2 flex flex-col items-start gap-1">
          {xpPops.map((p) => (
            <span key={p.key} className="xp-pop whitespace-nowrap rounded-full bg-[#00e9fa] px-2.5 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] font-semibold uppercase tracking-wider text-[#0c0c0e]">
              +{p.amount} XP · {p.label}
            </span>
          ))}
        </div>
        <button
          onClick={() => setCabinetOpen(true)}
          className="glass group flex items-center gap-3 rounded-2xl p-1.5 pr-4 text-left"
          aria-label={`Nivel ${level}, ${rank}. ${xp} XP. Abrir vitrina de logros`}
        >
          <span className="hex grid size-11 place-items-center bg-[#00e9fa] font-['JetBrains_Mono',ui-monospace,monospace] text-base font-bold text-[#0c0c0e] transition-transform duration-500 group-hover:rotate-[30deg]">
            {level}
          </span>
          <span className="flex flex-col">
            <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-white/55">
              Nv. {level} · <span className="text-white">{rank}</span>
            </span>
            <span className="mt-1.5 block h-1 w-28 overflow-hidden rounded-full bg-white/10 sm:w-36">
              <span className="block h-full rounded-full bg-[#00e9fa] transition-[width] duration-700 ease-out-expo" style={{ width: `${Math.round(levelProgress * 100)}%` }} />
            </span>
            <span className="mt-1.5 flex items-center gap-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] text-white/50">
              <span>
                {xp.toLocaleString("es-ES")}
                {nextLevelXp ? ` / ${nextLevelXp.toLocaleString("es-ES")}` : ""} XP
              </span>
              <span className="flex items-center gap-1">
                <Icon.trophy className="size-3" />
                {count}/{ACHIEVEMENTS.length}
              </span>
            </span>
          </span>
        </button>
      </div>

      <button
        onClick={toggleSound}
        aria-pressed={sound}
        aria-label={sound ? "Desactivar sonido" : "Activar sonido"}
        className={cn(
          "glass fixed bottom-4 right-[88px] z-40 flex h-12 items-center gap-3 rounded-full px-4 transition-all duration-700 ease-out-expo hover:text-[#00e9fa]",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <span className="flex h-4 items-end gap-[3px]">
          {[0.9, 0.6, 1.1, 0.75].map((d, i) => (
            <span
              key={i}
              className={cn("h-full w-[2px] origin-bottom rounded-full bg-current", sound ? "animate-eq" : "scale-y-[0.25]")}
              style={{ animationDuration: `${d}s`, animationDelay: `${i * 0.12}s` }} />
          ))}
        </span>
        <span className="hidden font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] sm:inline">Sonido {sound ? "on" : "off"}</span>
      </button>
    </>
  );
}

/* ── Achievement toasts ──────────────────────────────────────── */
function Toasts() {const { toasts } = useGame();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[85] flex flex-col items-center gap-2 px-4 md:bottom-6" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.key} className="toast glass relative flex w-full max-w-[24rem] items-center gap-4 overflow-hidden rounded-full p-2 pr-6">
          <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-[#00e9fa] text-lg text-[#0c0c0e]">
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-[#00e9fa] opacity-60" />
            <span className="relative font-['JetBrains_Mono',ui-monospace,monospace] font-bold">{t.achievement.glyph}</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.16em] text-[#00e9fa]">Logro desbloqueado · +{t.achievement.xp} XP</span>
            <span className="block truncate text-[15px] font-semibold tracking-tight text-white">{t.achievement.title}</span>
            <span className="block truncate text-xs text-white/55">{t.achievement.desc}</span>
          </span>
          <span className="toast-shine pointer-events-none absolute inset-0" />
        </div>
      ))}
    </div>
  );
}

/* ── Trophy cabinet ──────────────────────────────────────────── */
function Cabinet() {const { cabinetOpen, setCabinetOpen, unlocked, xp, level, rank, levelProgress, nextLevelXp, visited, reset, sfx } = useGame();
  useScrollLock(cabinetOpen);

  useEffect(() => {if (!cabinetOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setCabinetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cabinetOpen, setCabinetOpen]);

  const close = () => {sfx("close");
    setCabinetOpen(false);
  };
  const zones = TRACKED_SECTIONS.filter((s) => visited.includes(s)).length;
  const count = Object.keys(unlocked).length;

  return (
    <div className={cn("fixed inset-0 z-[75]", !cabinetOpen && "pointer-events-none")} inert={!cabinetOpen}>
      <div className={cn("absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500", cabinetOpen ? "opacity-100" : "opacity-0")} onClick={close} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Vitrina de logros"
        className={cn(
          "surface-coal absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[var(--canvas)] transition-transform duration-500 ease-out-expo",
          cabinetOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--rule)] p-6">
          <div>
            <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Perfil de jugador</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">Vitrina de logros</p>
          </div>
          <button onClick={close} className="grid size-10 place-items-center rounded-full border border-[var(--rule)] transition-colors hover:bg-white/10" aria-label="Cerrar">
            <Icon.close />
          </button>
        </div>

        <div className="no-scrollbar flex-1 overflow-y-auto p-6">
          <div className="flex items-center gap-5 rounded-2xl border border-[var(--rule)] bg-[var(--panel)] p-5">
            <span className="hex grid size-16 shrink-0 place-items-center bg-[#00e9fa] font-['JetBrains_Mono',ui-monospace,monospace] text-2xl font-bold text-[#0c0c0e]">{level}</span>
            <div className="min-w-0 flex-1">
              <p className="text-lg font-semibold tracking-tight">{rank}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[#00e9fa] transition-[width] duration-700" style={{ width: `${Math.round(levelProgress * 100)}%` }} />
              </div>
              <p className="mt-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-[var(--ink-soft)]">
                {xp.toLocaleString("es-ES")} XP{" "}
                {nextLevelXp ? `· ${(nextLevelXp - xp).toLocaleString("es-ES")} para «${LEVELS[level]?.rank}»` : "· Nivel máximo"}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--rule)] p-4">
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Logros</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">
                {count}
                <span className="text-[var(--ink-soft)]">/{ACHIEVEMENTS.length}</span>
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--rule)] p-4">
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Zonas del mapa</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">
                {zones}
                <span className="text-[var(--ink-soft)]">/{TRACKED_SECTIONS.length}</span>
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {TRACKED_SECTIONS.map((s) => (
              <span
                key={s}
                className={cn(
                  "rounded-full px-2.5 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-wider",
                  visited.includes(s) ? "bg-[#00e9fa]/15 text-[#00e9fa]" : "bg-white/5 text-[var(--ink-soft)]/60",
                )}
              >
                {visited.includes(s) ? "✓ " : ""}
                {SECTION_LABELS[s]}
              </span>
            ))}
          </div>

          <ul className="mt-6 space-y-2">
            {ACHIEVEMENTS.map((a) => {
              const done = !!unlocked[a.id];
              const hidden = a.secret && !done;
              return (
                <li key={a.id} className={cn("flex items-center gap-4 rounded-2xl border p-3 pr-4", done ? "border-[#00e9fa]/30 bg-[#00e9fa]/[0.06]" : "border-[var(--rule)]")}>
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full font-['JetBrains_Mono',ui-monospace,monospace] text-lg",
                      done ? "bg-[#00e9fa] text-[#0c0c0e]" : "bg-white/5 text-[var(--ink-soft)]",
                    )}
                  >
                    {hidden ? "?" : done ? a.glyph : <Icon.lock className="size-4" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium tracking-tight">{hidden ? "Logro secreto" : a.title}</span>
                    <span className="block text-xs text-[var(--ink-soft)]">{hidden ? "Algunos códigos nunca pasan de moda…" : a.desc}</span>
                  </span>
                  <span className={cn("font-['JetBrains_Mono',ui-monospace,monospace] text-[11px]", done ? "text-[#00e9fa]" : "text-[var(--ink-soft)]")}>+{a.xp}</span>
                </li>
              );
            })}
          </ul>

          <button
            onClick={() => {
              if (window.confirm("¿Reiniciar todo tu progreso de logros y XP?")) reset();
            }}
            className="mt-6 w-full rounded-full border border-[var(--rule)] py-3 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)] transition-colors hover:border-ember hover:text-[#ff5a36]"
          >
            Reiniciar progreso
          </button>
        </div>
      </aside>
    </div>
  );
}

/* ── Contextual cursor label ("Play", "Ver", "Arrastra") ─────── */
function CursorFollower() {const ref = useRef(null);
  const labelRef = useRef(null);
  useEffect(() => {
    if (window.self !== window.top) return; // keep OS cursor when embedded
    if (!window.matchMedia("(pointer:fine)").matches) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let shown = false;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = (e.target ?? null)?.closest?.("[data-cursor]") ?? null;
      const label = target?.dataset.cursor;
      if (label) {
        if (labelRef.current && labelRef.current.textContent !== label) labelRef.current.textContent = label;
        if (!shown) {
          shown = true;
          x = tx;
          y = ty;
          ref.current?.classList.add("is-on");
        }
      } else if (shown) {shown = false;
        ref.current?.classList.remove("is-on");
      }
    };
    const loop = () => {raf = requestAnimationFrame(loop);
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    // a click usually opens something (modal, menu…): hide the label until the pointer moves again
    const onDown = () => {shown = false;
      ref.current?.classList.remove("is-on");
    };
    window.addEventListener("pointermove", onMove, {passive: true });
    window.addEventListener("pointerdown", onDown, {passive: true });
    raf = requestAnimationFrame(loop);
    return () => {window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="cursor-follower pointer-events-none fixed left-0 top-0 md:block">
      <span ref={labelRef} className="cursor-label" />
    </div>
  );
}

/* ── Cookie consent (GDPR) ───────────────────────────────────── */
function CookieBanner() {const { booted } = useGame();
  const [show, setShow] = useState(false);
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState({ analytics: true, marketing: false });

  useEffect(() => {if (!booted) return;
    try {
      if (localStorage.getItem("xlerion-cookies")) return;
    } catch {return;
    }
    const t = window.setTimeout(() => setShow(true), 2200);
    return () => window.clearTimeout(t);
  }, [booted]);

  useEffect(() => {const open = () => {
      setShow(true);
      setCustom(true);
    };
    window.addEventListener("xlr:cookies", open);
    return () => window.removeEventListener("xlr:cookies", open);
  }, []);

  const save = (value) => {try {
      localStorage.setItem("xlerion-cookies", JSON.stringify({ ...value, necessary: true, date: Date.now() }));
    } catch {/* ignore */
    }
    setShow(false);
    setCustom(false);
  };

  return (
    <div
      className={cn(
        "glass fixed bottom-20 right-4 z-[65] w-[calc(100%-2rem)] max-w-sm rounded-[1.25rem] p-5 transition-all duration-700 ease-out-expo",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0",
      )}
      role="dialog"
      aria-label="Preferencias de cookies"
      inert={!show}
    >
      <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.16em] text-[#00e9fa]">Cookies</p>
      <p className="mt-2 text-sm leading-relaxed text-white/75">
        Usamos cookies necesarias para que la web funcione y, si nos dejas, otras para medir y mejorar. Tus logros se guardan solo en tu navegador.
      </p>
      {custom && (
        <div className="mt-4 space-y-2 text-sm">
          {[
            { k: "necessary", label: "Necesarias", locked: true },
            {k: "analytics", label: "Analíticas" },
            {k: "marketing", label: "Marketing" },
          ].map((o) => {const checked = o.locked ? true : prefs[o.k];
            return (
              <label key={o.k} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5">
                <span>{o.label}</span>
                <input
                  type="checkbox"
                  className="size-4 accent-[#00e9fa]"
                  checked={checked}
                  disabled={o.locked}
                  onChange={(e) => setPrefs((p) => ({ ...p, [o.k]: e.target.checked }))}
                />
              </label>
            );
          })}
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => save({ analytics: true, marketing: true })} className="rounded-full bg-[#00e9fa] px-4 py-2 text-sm font-medium text-[#0c0c0e] transition-colors hover:bg-white">
          Aceptar todo
        </button>
        {custom ? (
          <button onClick={() => save(prefs)} className="rounded-full border border-white/20 px-4 py-2 text-sm transition-colors hover:bg-white hover:text-black">
            Guardar selección
          </button>
        ) : (
          <>
            <button onClick={() => save({ analytics: false, marketing: false })} className="rounded-full border border-white/20 px-4 py-2 text-sm transition-colors hover:bg-white hover:text-black">
              Solo necesarias
            </button>
            <button onClick={() => setCustom(true)} className="px-2 py-2 text-sm text-white/60 underline-offset-4 hover:text-white">
              Configurar
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Konami: retro CRT mode ──────────────────────────────────── */
function RetroOverlay() {const { retro, setRetro } = useGame();
  if (!retro) return null;
  return (
    <>
      <div className="crt pointer-events-none fixed inset-0 z-[90]" aria-hidden="true" />
      <button
        onClick={() => setRetro(false)}
        className="fixed left-1/2 top-20 z-[91] -translate-x-1/2 rounded-full bg-[#00e9fa] px-4 py-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] font-semibold uppercase tracking-widest text-[#0c0c0e] shadow-[0_0_30px_rgba(0,233,250,0.5)]"
      >
        ★ Modo retro activado · Salir ✕
      </button>
    </>
  );
}

export function Overlays() {return (
    <>
      <TopProgress />
      <Hud />
      <Toasts />
      <Cabinet />
      <CursorFollower />
      <CookieBanner />
      <RetroOverlay />
    </>
  );
}
