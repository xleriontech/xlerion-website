import {useEffect, useRef, useState } from "react";
import {useGame } from '../context/GameContext';
import {clamp, scrollToId, useLocalTime, usePrefersReducedMotion } from '../lib/hooks';
import {Button, Em, Icon, LiveDot, HERO_MARK_PATHS } from './ui';
/* The X mark is sampled into pixel-particles that scatter under the cursor
   (miscstudio). Scrolling "accelerates" them into a warp tunnel until the
   light barrier bursts into the next section (loumi's "scroll to burst it"). */
export function Hero() {const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0);
  const bootedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const { booted, unlock, openTrailer } = useGame();
  const unlockRef = useRef(unlock);
  const time = useLocalTime("America/Bogota");
  const reduced = usePrefersReducedMotion();

  useEffect(() => {unlockRef.current = unlock;
  }, [unlock]);
  useEffect(() => {bootedRef.current = booted;
  }, [booted]);

  useEffect(() => {let raf = 0;
    const measure = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = clamp(-r.top / Math.max(1, r.height - window.innerHeight));
      progressRef.current = v;
      setProgress(Math.round(v * 1000) / 1000);
    };
    const onScroll = () => {if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, {passive: true });
    window.addEventListener("resize", onScroll);
    return () => {window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {if (progress > 0.9) unlock("ignition");
  }, [progress, unlock]);

  useEffect(() => {const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let particles = [];
    let stars = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let scatter = 0;
    let scattered = false;

    const build = () => {const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      if (!W || !H) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = W < 768;
      const size = mobile ? Math.min(W * 0.56, H * 0.28) : Math.min(H * 0.72, W * 0.4);
      cx = mobile ? W / 2 : W * 0.72;
      cy = mobile ? H * 0.21 : H * 0.5;
      const S = Math.max(16, Math.round(size));
      const off = document.createElement("canvas");
      off.width = S;
      off.height = S;
      const o = off.getContext("2d");
      if (!o) return;
      o.scale(S / 64, S / 64);
      o.fillStyle = "#fff";
      HERO_MARK_PATHS.forEach((d) => o.fill(new Path2D(d)));
      const data = o.getImageData(0, 0, S, S).data;
      const gap = mobile ? 5 : Math.max(5, Math.round(S / 92));
      const prev = particles;
      particles = [];
      let idx = 0;
      for (let y = 0; y < S; y += gap) {
        for (let x = 0; x < S; x += gap) {
          if (data[(y * S + x) * 4 + 3] > 128) {
            const hx = cx - S / 2 + x;
            const hy = cy - S / 2 + y;
            const old = prev[idx++];
            particles.push({
              hx,
              hy,
              x: old ? old.x : reduced ? hx : Math.random() * W,
              y: old ? old.y : reduced ? hy : Math.random() * H,
              vx: 0,
              vy: 0,
              r: 0.6 + Math.random() * 0.9,
              volt: Math.random() < 0.1,
              s: Math.random() < 0.18 ? 2.4 : 1.6,
              ph: Math.random() * Math.PI * 2,
            });
          }
        }
      }
      if (!stars.length) {stars = Array.from({ length: mobile ? 120 : 240 }, () => ({ a: Math.random() * Math.PI * 2, d: Math.random(), z: 0.15 + Math.random() * 0.85, p: Math.random() * Math.PI * 2 }));
      }
    };

    const drawGroup = (volt) => {ctx.beginPath();
      for (const p of particles) {
        if (p.volt !== volt) continue;
        if (p.vx * p.vx + p.vy * p.vy < 5) ctx.rect(p.x, p.y, p.s, p.s);
      }
      ctx.fillStyle = volt ? "#00e9fa" : "rgba(243,243,238,0.92)";
      ctx.fill();
      ctx.beginPath();
      for (const p of particles) {if (p.volt !== volt) continue;
        if (p.vx * p.vx + p.vy * p.vy >= 5) {
          ctx.moveTo(p.x - p.vx * 2.5, p.y - p.vy * 2.5);
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.strokeStyle = volt ? "#00e9fa" : "rgba(243,243,238,0.75)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    const loop = (now) => {raf = requestAnimationFrame(loop);
      const dt = Math.min(2.5, (now - last) / 16.667);
      last = now;
      if (!visible || !W) return;
      const sp = progressRef.current;
      const b = clamp((sp - 0.08) / 0.82);
      const e = b * b * b;
      ctx.clearRect(0, 0, W, H);

      // starfield → warp tunnel
      const maxR = Math.hypot(W, H) * 0.65;
      ctx.beginPath();
      for (const s of stars) {
        s.d += (0.0005 + e * 0.03) * (0.35 + s.z) * dt;
        if (s.d >= 1) {
          s.d = 0.02 + Math.random() * 0.04;
          s.a = Math.random() * Math.PI * 2;
          s.z = Math.random();
        }
        const r = s.d * s.d * maxR + 6;
        const c = Math.cos(s.a);
        const si = Math.sin(s.a);
        const x = cx + c * r;
        const y = cy + si * r;
        const len = 1 + e * 180 * s.d * (0.4 + s.z);
        ctx.moveTo(x - c * len, y - si * len);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(243,243,238,${0.28 + e * 0.5})`;
      ctx.lineWidth = 1 + e;
      ctx.lineCap = "round";
      ctx.stroke();

      if (!bootedRef.current) return;

      const R = W < 768 ? 70 : 130;
      const R2 = R * R;
      const t = now * 0.001;
      const k = 0.04;
      const damp = Math.pow(0.84, dt);
      let hits = 0;
      for (const p of particles) {let tx = p.hx + Math.sin(t * 1.2 + p.ph) * 0.9;
        let ty = p.hy + Math.cos(t * 1.05 + p.ph) * 0.9;
        if (e > 0) {
          tx += (p.hx - cx) * e * 7 * p.r;
          ty += (p.hy - cy) * e * 7 * p.r;
        }
        p.vx += (tx - p.x) * k * dt;
        p.vy += (ty - p.y) * k * dt;
        if (mouse.active && e < 0.2) {const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / R) * 5 * dt;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
            hits++;
          }
        }
        p.vx *= damp;
        p.vy *= damp;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
      if (!scattered && hits > 25) {scatter += dt;
        if (scatter > 90) {
          scattered = true;
          unlockRef.current("scatter");
        }
      }
      drawGroup(false);
      drawGroup(true);
    };

    const onMove = (ev) => {const r = canvas.getBoundingClientRect();
      mouse.x = ev.clientX - r.left;
      mouse.y = ev.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => {mouse.active = false;
    };

    const ro = new ResizeObserver(() => build());
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => {visible = en.isIntersecting;
    });
    io.observe(section);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    build();
    raf = requestAnimationFrame(loop);

    return () => {cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  const b = clamp((progress - 0.08) / 0.82);
  const e = b * b * b;
  const speed = Math.round(e * 299792);
  const textOut = clamp((progress - 0.02) / 0.28);
  const flash = clamp((progress - 0.84) / 0.14);
  const status = progress < 0.06 ? "En espera" : progress < 0.9 ? "Acelerando" : "Barrera rota";

  return (
    <section ref={sectionRef} id="top" className="surface-void relative h-[240vh] bg-[var(--canvas)]" aria-label="XLERION — portada">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_72%_50%,transparent_35%,rgba(10,10,11,0.85)_100%)] max-md:bg-[radial-gradient(120%_70%_at_50%_30%,transparent_30%,rgba(10,10,11,0.92)_100%)]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="grain" />
        </div>

        <div
          className="shell relative z-10 flex h-full flex-col justify-end pb-32 md:justify-center md:pb-0"
          style={{
            opacity: 1 - textOut,
            transform: `translate3d(0, ${-textOut * 110}px, 0)`,
            pointerEvents: textOut > 0.6 ? "none" : undefined }}
        >
          <div className="max-w-[46rem]">
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
              <span className="flex items-center gap-2 text-[var(--ink)]">
                <LiveDot /> Desarrollando Total Darkness
              </span>
              <span className="hidden sm:inline">Bogotá, Colombia</span>
              <span>
                <time>{time}</time> en Bogotá
              </span>
            </p>
            <h1 className="mt-6 text-[clamp(3.3rem,1.4rem_+_8vw,9.5rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
              <span className="block">Creamos mundos</span>
              <span className="block">
                que nacen <Em className="pr-2 text-[#00e9fa]">libres.</Em>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-[clamp(1.05rem,0.95rem_+_0.4vw,1.35rem)] leading-snug tracking-[-0.015em]">
              Estudio independiente desde Bogotá. <span className="sheen">Creatividad, código y arte para convertir ideas en experiencias jugables.</span>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button label="Ver tráiler" caption="TOTAL DARKNESS · 2:14" onClick={openTrailer} icon={<Icon.play className="size-3.5" />} cursor="Play" />
              <Button label="Explorar juegos" caption="4 lanzados · 2 en camino" variant="secondary" onClick={() => scrollToId("juegos")} />
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10" style={{ opacity: 1 - flash }}>
          <div className="shell flex items-end justify-between gap-6 pb-6 md:pb-8">
            <div className="flex items-center gap-4">
              <span className="relative flex h-12 w-7 shrink-0 justify-center rounded-full border border-white/25">
                <span className="mt-2 h-2 w-[2px] animate-scrollcue rounded-full bg-[#00e9fa]" />
              </span>
              <p className="hidden font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase leading-relaxed tracking-[0.14em] sm:block">
                <span className="text-[var(--ink)]">¿Listo para acelerar?</span>
                <br />
                <span className="text-[var(--ink-soft)]">Desliza para romper la barrera</span>
              </p>
            </div>
            <div className="w-48 text-right font-['JetBrains_Mono',ui-monospace,monospace] uppercase sm:w-64" aria-live="off">
              <div className="flex justify-between text-[10px] tracking-[0.14em] text-[var(--ink-soft)]">
                <span>Velocidad</span>
                <span className={progress >= 0.9 ? "text-[#00e9fa]" : ""}>{status}</span>
              </div>
              <div className="mt-1 text-xl tabular-nums tracking-tight sm:text-2xl">
                {speed.toLocaleString("es-ES")} <span className="text-xs text-[var(--ink-soft)]">km/s</span>
              </div>
              <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full origin-left bg-[#00e9fa]" style={{ transform: `scaleX(${b})` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-20 bg-[#f1f0ea]" style={{ opacity: flash }} />
      </div>
    </section>
  );
}
