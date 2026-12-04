import {useEffect, useRef, useState } from "react";
import {XMark } from './ui';
import {cn } from '../utils/cn';

const TIPS = [
  "Pulsa ↑ ↑ ↓ ↓ ← → ← → B A en cualquier momento.",
  "Explora cada zona de la web para ganar XP y subir de nivel.",
  "Activa el sonido para una experiencia completa.",
  "Más abajo hay un arcade jugable. Bate el récord.",
];

/** Game-style boot: progress line → "press any key" → shutters split open. */
export function Loader({onDone }) {const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading");
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);
  const phaseRef = useRef(phase);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {let raf = 0;
    const start = performance.now();
    const D = 2000;
    const tick = (now) => {
      if (phaseRef.current === "opening") return;
      const t = Math.min(1, (now - start) / D);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.floor(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setPhase((p) => (p === "loading" ? "ready" : p));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {if (phase === "ready") {
      const id = window.setTimeout(() => setPhase("opening"), 950);
      return () => window.clearTimeout(id);
    }
    if (phase === "opening") {const id = window.setTimeout(onDone, 1250);
      return () => window.clearTimeout(id);
    }
  }, [phase, onDone]);

  useEffect(() => {const skip = () => {
      if (phaseRef.current !== "opening") {
        setProgress(100);
        setPhase("opening");
      }
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  const opening = phase === "opening";
  const shutter = "absolute inset-x-0 h-1/2 bg-[#0a0a0b] transition-transform duration-[1100ms] ease-in-out-cubic";

  return (
    <div
      className="fixed inset-0 z-[100] select-none"
      role="progressbar"
      aria-label="Cargando XLERION"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      <div className={cn(shutter, "top-0", opening && "-translate-y-full")} style={{ transitionDelay: opening ? "200ms" : "0ms" }} />
      <div className={cn(shutter, "bottom-0", opening && "translate-y-full")} style={{ transitionDelay: opening ? "200ms" : "0ms" }} />

      {/* progress = the seam the shutters split along */}
      <div
        className={cn("absolute inset-x-0 top-1/2 h-px -translate-y-1/2 transition-opacity duration-500", opening && "opacity-0")}
        style={{ transitionDelay: opening ? "520ms" : "0ms" }}
      >
        <div className="h-full origin-left bg-[#00e9fa] shadow-[0_0_24px_2px_rgba(0,233,250,0.6)]" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>

      <div className={cn("absolute inset-0 text-[#f1f0ea] transition-opacity duration-300", opening && "opacity-0")}>
        <div className="shell absolute inset-x-0 top-0 flex justify-between pt-6 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase leading-relaxed tracking-[0.16em] text-white/45">
          <span>
            XLR Engine 4.2.1
            <br />
            Build 2026.11
          </span>
          <span className="text-right">
            XLERION Interactive
            <br />
            Madrid · Montréal · Tokio
          </span>
        </div>

        <div className="absolute bottom-[calc(50%+28px)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-5">
          <XMark className="size-12 text-[#00e9fa]" />
          <div className="flex overflow-hidden py-[0.08em] text-[clamp(2.2rem,1rem_+_4vw,4.2rem)] font-semibold leading-none tracking-[-0.05em]">
            {"XLERION".split("").map((ch, i) => (
              <span key={i} className="inline-block animate-letter" style={{ animationDelay: `${120 + i * 60}ms` }}>
                {ch}
              </span>
            ))}
          </div>
        </div>

        <div className="shell absolute inset-x-0 top-[calc(50%+16px)] flex items-start justify-between font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em]">
          <span className="pt-2 text-white/50">{phase === "loading" ? "Cargando mundos" : "Sistema listo"}</span>
          <span className="text-4xl tabular-nums tracking-tight text-white md:text-6xl">
            {String(progress).padStart(3, "0")}
            <span className="text-[#00e9fa]">%</span>
          </span>
        </div>

        <div className="shell absolute inset-x-0 bottom-0 flex flex-col gap-3 pb-6 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase leading-relaxed tracking-[0.16em] sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-white/50">
            <span className="text-[#00e9fa]">Consejo —</span> {tip}
          </p>
          <p className={cn(phase === "ready" ? "animate-blink text-white" : "text-white/40")}>
            {phase === "ready" ? "Pulsa cualquier tecla" : "Pulsa cualquier tecla para saltar"}
          </p>
        </div>
      </div>
    </div>
  );
}
