import {useEffect, useRef, useState } from "react";
import {useGame } from '../context/GameContext';
import {Icon, Overline, SectionTitle, pad } from '../components/ui';
import {cn } from '../utils/cn';
const SEED = [
  {n: "VAE", s: 4820 },
  {n: "XLR", s: 3610 },
  {n: "NUL", s: 2475 },
  {n: "ORB", s: 1530 },
  {n: "KIT", s: 890 },
];
const BOARD_KEY = "xlerion-arcade-board";
const BEST_KEY = "xlerion-arcade-best";

function loadMine(){try {
    return JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch {return [];
  }
}
function buildBoard(mine){return [...SEED, ...mine.map((m) => ({ ...m, me: true }))].sort((a, b) => b.s - a.s).slice(0, 7);
}

/* The differentiator: a playable pseudo-3D lane racer ("Velocity Rift Mini")
   drawn on canvas. Speed keeps accelerating — the brand idea, made playable. */
export function Arcade() {const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY) || 0);
    } catch {return 0;
    }
  });
  const [board, setBoard] = useState(() => buildBoard(loadMine()));
  const [initials, setInitials] = useState("");
  const [saved, setSaved] = useState(false);
  const [newBest, setNewBest] = useState(false);
  const api = useRef({ start: () => {}, move: () => {} });
  const {unlock, sfx, unlocked } = useGame();
  const cbs = useRef({unlock, sfx });
  const bestRef = useRef(best);

  useEffect(() => {cbs.current = { unlock, sfx };
  }, [unlock, sfx]);
  useEffect(() => {bestRef.current = best;
  }, [best]);

  useEffect(() => {const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let unit = 0;
    let raf = 0;
    let last = performance.now();
    let inView = false;
    const HORIZON = 0.4;
    const ZFAR = 42;
    const PZ = 1.7;
    const g = {
      phase: "idle",
      lane: 0,
      px: 0,
      speed: 10,
      dist: 0,
      score: 0,
      next: 8,
      t: 0,
      shake: 0,
      flash: 0,
      scoreHit: false,
      obs: [],
      sparks: [],
    };
    const stars = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() }));

    const proj = (x, z) => {const s = 1 / (1 + z * 0.2);
      const hy = H * HORIZON;
      return { x: W / 2 + x * unit * s, y: hy + (H - hy) * s, s };
    };

    const burst = (x, y, c, n) => {for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 1 + Math.random() * 5;
        g.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, life: 1, c });
      }
    };

    const start = () => {Object.assign(g, { phase: "playing", lane: 0, px: 0, speed: 10, dist: 0, score: 0, next: 8, t: 0, shake: 0, flash: 0, scoreHit: false, obs: [], sparks: [] });
      setPhase("playing");
      setScore(0);
      setSaved(false);
      setInitials("");
      setNewBest(false);
      cbs.current.sfx("start");
      cbs.current.unlock("arcade_play");
      last = performance.now();
    };
    const move = (d) => {if (g.phase !== "playing") return;
      const n = Math.max(-1, Math.min(1, g.lane + d));
      if (n !== g.lane) {
        g.lane = n;
        cbs.current.sfx("hover");
      }
    };
    api.current = {start, move };

    const spawn = () => {const lanes = [-1, 0, 1].sort(() => Math.random() - 0.5);
      const blocks = Math.random() < Math.min(0.5, 0.15 + g.t * 0.01) ? 2 : 1;
      for (let i = 0; i < blocks; i++) g.obs.push({ lane: lanes[i], z: ZFAR, kind: "wall" });
      if (Math.random() < 0.45) g.obs.push({ lane: lanes[blocks + Math.floor(Math.random() * (3 - blocks))], z: ZFAR, kind: "orb" });
    };

    const crash = () => {g.phase = "over";
      g.shake = 16;
      g.flash = 1;
      const p = proj(g.px, PZ);
      burst(p.x, p.y - 10, "#ff5a36", 40);
      burst(p.x, p.y - 10, "#00e9fa", 20);
      cbs.current.sfx("crash");
      const final = Math.floor(g.score);
      setScore(final);
      setPhase("over");
      if (final > bestRef.current) {
        setBest(final);
        setNewBest(true);
        try {
          localStorage.setItem(BEST_KEY, String(final));
        } catch {/* ignore */
        }
      }
    };

    const update = (dt) => {g.t += dt;
      g.speed = Math.min(34, 10 + g.t * 0.6);
      const dz = g.speed * dt;
      g.dist += dz;
      g.score += dz * 4;
      g.next -= dz;
      if (g.next <= 0) {
        spawn();
        g.next = Math.max(5.5, 11 - g.t * 0.12);
      }
      g.px += (g.lane - g.px) * Math.min(1, dt * 16);
      for (const o of g.obs) {const prevZ = o.z;
        o.z -= dz;
        if (!o.hit && prevZ >= PZ - 0.45 && o.z <= PZ + 0.45 && Math.abs(o.lane - g.px) < 0.55) {
          if (o.kind === "wall") {
            crash();
            return;
          }
          o.hit = true;
          g.score += 100;
          cbs.current.sfx("coin");
          const p = proj(o.lane, PZ);
          burst(p.x, p.y - 20, "#00e9fa", 16);
        }
      }
      g.obs = g.obs.filter((o) => o.z > -2 && !o.hit);
      if (!g.scoreHit && g.score >= 1000) {g.scoreHit = true;
        cbs.current.unlock("arcade_score");
      }
    };

    const drawObs = (o) => {const p = proj(o.lane, o.z);
      ctx.globalAlpha = Math.max(0, Math.min(1, (ZFAR - o.z) / 6));
      if (o.kind === "wall") {
        const w = unit * 0.8 * p.s;
        const h = unit * 0.42 * p.s;
        const q = proj(o.lane, o.z + 0.5);
        const w2 = unit * 0.8 * q.s;
        const h2 = unit * 0.42 * q.s;
        ctx.fillStyle = "#ff9a80";
        ctx.beginPath();
        ctx.moveTo(p.x - w / 2, p.y - h);
        ctx.lineTo(p.x + w / 2, p.y - h);
        ctx.lineTo(q.x + w2 / 2, q.y - h2);
        ctx.lineTo(q.x - w2 / 2, q.y - h2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ff5a36";
        ctx.shadowColor = "#ff5a36";
        ctx.shadowBlur = 16 * p.s;
        ctx.fillRect(p.x - w / 2, p.y - h, w, h);
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(10,10,11,0.45)";
        for (let k = 0; k < 3; k++) ctx.fillRect(p.x - w / 2 + w * (0.1 + k * 0.32), p.y - h, w * 0.12, h);
      } else {const r = unit * 0.12 * p.s;
        const cy = p.y - r * 2.2 - Math.sin(g.t * 6 + o.z) * r * 0.35;
        ctx.fillStyle = "#00e9fa";
        ctx.shadowColor = "#00e9fa";
        ctx.shadowBlur = 20 * p.s;
        ctx.beginPath();
        ctx.arc(p.x, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(0,233,250,0.5)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, cy, r * 1.6, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const drawShip = () => {const p = proj(g.px, PZ);
      const s = unit * p.s;
      ctx.save();
      ctx.translate(p.x, p.y - s * 0.1);
      ctx.rotate((g.lane - g.px) * 0.5);
      const fl = s * (0.16 + Math.random() * 0.1) * (0.6 + g.speed / 34);
      ctx.fillStyle = "#7b5cff";
      ctx.shadowColor = "#7b5cff";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(-s * 0.07, s * 0.06);
      ctx.lineTo(0, s * 0.06 + fl);
      ctx.lineTo(s * 0.07, s * 0.06);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#00e9fa";
      ctx.shadowColor = "#00e9fa";
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.3);
      ctx.lineTo(s * 0.26, s * 0.08);
      ctx.lineTo(s * 0.08, s * 0.03);
      ctx.lineTo(0, s * 0.08);
      ctx.lineTo(-s * 0.08, s * 0.03);
      ctx.lineTo(-s * 0.26, s * 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#0a0a0b";
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.17);
      ctx.lineTo(s * 0.05, -s * 0.01);
      ctx.lineTo(-s * 0.05, -s * 0.01);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {if (!W) return;
      const hy = H * HORIZON;
      ctx.save();
      if (g.shake > 0) ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);

      const sky = ctx.createLinearGradient(0, 0, 0, hy);
      sky.addColorStop(0, "#07070a");
      sky.addColorStop(1, "#1c1236");
      ctx.fillStyle = sky;
      ctx.fillRect(-20, -20, W + 40, hy + 20);
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      for (const s of stars) {
        const sz = s.s > 0.85 ? 2 : 1;
        ctx.fillRect(s.x * W, s.y * hy * 0.9, sz, sz);
      }

      const sunR = Math.min(W, H) * 0.19;
      const sunY = hy - sunR * 0.1;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, hy);
      ctx.clip();
      const sg = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR * 0.4);
      sg.addColorStop(0, "#00e9fa");
      sg.addColorStop(1, "#7b5cff");
      ctx.fillStyle = sg;
      ctx.shadowColor = "rgba(0,233,250,0.5)";
      ctx.shadowBlur = 40;
      ctx.beginPath();
      ctx.arc(W / 2, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#1c1236";
      for (let i = 0; i < 6; i++) ctx.fillRect(W / 2 - sunR, sunY - sunR * 0.05 + i * sunR * 0.17, sunR * 2, 1.5 + i * 1.4);
      ctx.restore();

      ctx.fillStyle = "#060608";
      ctx.fillRect(-20, hy, W + 40, H - hy + 20);
      const hg = ctx.createLinearGradient(0, hy - 24, 0, hy + 24);
      hg.addColorStop(0, "rgba(123,92,255,0)");
      hg.addColorStop(0.5, "rgba(123,92,255,0.5)");
      hg.addColorStop(1, "rgba(123,92,255,0)");
      ctx.fillStyle = hg;
      ctx.fillRect(0, hy - 24, W, 48);

      ctx.strokeStyle = "rgba(123,92,255,0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      const off = g.dist % 2;
      for (let z = 2 - off; z < ZFAR; z += 2) {const a = proj(-9, z);
        const b = proj(9, z);
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      for (let x = -7.5; x <= 7.5; x += 1) {if (Math.abs(x) === 1.5) continue;
        const a = proj(x, -0.8);
        const b = proj(x, ZFAR);
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();

      ctx.strokeStyle = "#00e9fa";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#00e9fa";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (const x of [-1.5, 1.5]) {const a = proj(x, -0.8);
        const b = proj(x, ZFAR);
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      const sorted = [...g.obs].sort((a, b) => b.z - a.z);
      sorted.filter((o) => o.z >= PZ).forEach(drawObs);
      if (g.phase !== "over") drawShip();
      sorted.filter((o) => o.z < PZ).forEach(drawObs);

      for (const sp of g.sparks) {ctx.globalAlpha = Math.max(0, sp.life);
        ctx.fillStyle = sp.c;
        ctx.fillRect(sp.x, sp.y, 3, 3);
      }
      ctx.globalAlpha = 1;

      if (g.phase !== "idle") {const fs = Math.max(12, Math.min(18, W * 0.026));
        ctx.font = `600 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.textBaseline = "top";
        ctx.textAlign = "left";
        ctx.fillStyle = "#f3f3ee";
        ctx.fillText(`PTS ${String(Math.floor(g.score)).padStart(5, "0")}`, 16, 14);
        ctx.textAlign = "right";
        ctx.fillStyle = "#00e9fa";
        ctx.fillText(`x${(g.speed / 10).toFixed(1)}`, W - 16, 14);
        ctx.textAlign = "left";
      }
      if (g.flash > 0) {ctx.fillStyle = `rgba(255,255,255,${g.flash * 0.6})`;
        ctx.fillRect(-20, -20, W + 40, H + 40);
      }
      ctx.restore();
    };

    const resize = () => {const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      unit = Math.min(W * 0.24, H * 0.3);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const loop = (now) => {raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!inView || !W) return;
      if (g.phase === "playing") update(dt);
      else if (g.phase === "idle") g.dist += dt * 5;
      g.shake = Math.max(0, g.shake - dt * 50);
      g.flash = Math.max(0, g.flash - dt * 2.5);
      const f = dt * 60;
      for (const sp of g.sparks) {
        sp.x += sp.vx * f;
        sp.y += sp.vy * f;
        sp.vy += 0.15 * f;
        sp.life -= 0.022 * f;
      }
      if (g.sparks.length) g.sparks = g.sparks.filter((s) => s.life > 0);
      draw();
    };

    const onKey = (e) => {if (!inView) return;
      const target = e.target ?? null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const k = e.key.toLowerCase();
      if (g.phase === "playing") {
        if (k === "arrowleft" || k === "a") {
          e.preventDefault();
          move(-1);
        } else if (k === "arrowright" || k === "d") {e.preventDefault();
          move(1);
        } else if (k === " " || k === "arrowup" || k === "arrowdown") e.preventDefault();
      } else if ((k === " " || k === "enter") && tag !== "BUTTON" && tag !== "A") {e.preventDefault();
        start();
      }
    };
    const onPointer = (e) => {if (g.phase !== "playing") return;
      const r = canvas.getBoundingClientRect();
      move(e.clientX - r.left < r.width / 2 ? -1 : 1);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      ([en]) => {inView = en.isIntersecting;
      },
      {threshold: 0.35 },
    );
    io.observe(wrap);
    window.addEventListener("keydown", onKey);
    canvas.addEventListener("pointerdown", onPointer);
    resize();
    raf = requestAnimationFrame(loop);

    return () => {cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("keydown", onKey);
      canvas.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const save = (e) => {e.preventDefault();
    if (!initials) return;
    const mine = loadMine();
    mine.push({ n: initials.padEnd(3, "·"), s: score });
    const trimmed = mine.sort((a, b) => b.s - a.s).slice(0, 10);
    try {localStorage.setItem(BOARD_KEY, JSON.stringify(trimmed));
    } catch {/* ignore */
    }
    setBoard(buildBoard(trimmed));
    setSaved(true);
    sfx("coin");
  };

  return (
    <section id="arcade" data-section="arcade" className="surface-void dots relative overflow-hidden bg-[var(--canvas)]">
      <div className="pointer-events-none absolute -right-40 top-20 size-[36rem] rounded-full bg-[#7b5cff]/20 blur-[120px]" aria-hidden="true" />
      <div className="shell relative grid gap-12 py-24 md:py-36 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-4">
          <div>
            <Overline index="07">Arcade</Overline>
            <SectionTitle className="mt-8" lead="No lo leas." soft="Juégalo." />
            <p className="mt-6 text-lg leading-relaxed text-[var(--ink-soft)]">
              Una demo retro de <span className="text-[var(--ink)]">Velocity Rift</span> que nuestro equipo hizo en una game jam de 48 horas. Esquiva barreras, recoge orbes
              y aguanta mientras todo acelera.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--rule)] p-4">
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Tu récord</p>
              <p className="mt-1 text-3xl font-medium tabular-nums tracking-tight">{best.toLocaleString("es-ES")}</p>
            </div>
            <div className="rounded-2xl border border-[var(--rule)] p-4">
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Controles</p>
              <p className="mt-2 flex flex-wrap gap-1.5 font-['JetBrains_Mono',ui-monospace,monospace] text-xs">
                {["←", "→", "A", "D"].map((k) => (
                  <kbd key={k} className="rounded-md border border-[var(--rule)] px-2 py-1">
                    {k}
                  </kbd>
                ))}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">
              <p>Clasificación</p>
              <p>Top {board.length}</p>
            </div>
            <ol className="mt-3 divide-y divide-rule border-y border-[var(--rule)]">
              {board.map((e, i) => (
                <li key={`${e.n}-${e.s}-${i}`} className={cn("flex items-center justify-between py-2.5 font-['JetBrains_Mono',ui-monospace,monospace] text-sm", e.me && "text-[#00e9fa]")}>
                  <span className="flex items-center gap-4">
                    <span className="w-6 text-[var(--ink-soft)]">{pad(i + 1)}</span>
                    <span className="tracking-[0.2em]">{e.n}</span>
                    {e.me && <span className="text-[10px] uppercase tracking-wider">Tú</span>}
                  </span>
                  <span className="tabular-nums">{e.s.toLocaleString("es-ES")}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap gap-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.12em]">
            <span className={cn("rounded-full border px-3 py-1.5", unlocked.arcade_play ? "border-[#00e9fa] text-[#00e9fa]" : "border-[var(--rule)] text-[var(--ink-soft)]")}>◈ Insert coin</span>
            <span className={cn("rounded-full border px-3 py-1.5", unlocked.arcade_score ? "border-[#00e9fa] text-[#00e9fa]" : "border-[var(--rule)] text-[var(--ink-soft)]")}>
              » Velocidad de escape · 1.000 pts
            </span>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div ref={wrapRef} className="crt-bezel relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black sm:aspect-[4/3]">
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-manipulation" aria-label="Minijuego Velocity Rift Mini" role="img" />

            {phase === "idle" && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/35 p-6 text-center">
                <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.3em] text-[#00e9fa]">XLERION Arcade · Demo</p>
                <p className="mt-3 text-[clamp(2.4rem,1.5rem_+_3.4vw,4.5rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-white">
                  VELOCITY
                  <br />
                  RIFT <span className="text-[#00e9fa]">MINI</span>
                </p>
                <button
                  onClick={() => api.current.start()}
                  className="mt-8 flex items-center gap-3 rounded-full bg-[#00e9fa] px-6 py-3.5 font-['JetBrains_Mono',ui-monospace,monospace] text-sm font-semibold uppercase tracking-[0.14em] text-[#0c0c0e] transition-transform duration-300 hover:scale-[1.03]">
                  <Icon.play className="size-4" /> Pulsa start
                </button>
                <p className="mt-5 animate-blink font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.2em] text-white/60">Espacio · Enter · Toca para jugar</p>
              </div>
            )}

            {phase === "over" && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/65 p-6 text-center text-white backdrop-blur-[2px]">
                <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.3em] text-[#ff5a36]">Fin de la carrera</p>
                <p className="mt-2 text-[clamp(3rem,2rem_+_4vw,5.5rem)] font-semibold leading-none tabular-nums tracking-[-0.05em]">{score.toLocaleString("es-ES")}</p>
                <p className="mt-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-white/60">
                  {newBest ? <span className="text-[#00e9fa]">¡Nuevo récord personal!</span> : <>Récord: {best.toLocaleString("es-ES")}</>}
                </p>
                {!saved ? (
                  <form onSubmit={save} className="mt-6 flex items-center gap-2">
                    <label className="sr-only" htmlFor="arcade-initials">
                      Tus iniciales
                    </label>
                    <input
                      id="arcade-initials"
                      value={initials}
                      onChange={(e) => setInitials(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3))}
                      placeholder="AAA"
                      maxLength={3}
                      autoComplete="off"
                      className="w-24 rounded-full border border-white/25 bg-black/50 px-4 py-3 text-center font-['JetBrains_Mono',ui-monospace,monospace] text-lg uppercase tracking-[0.3em] outline-none focus:border-[#00e9fa]"
                    />
                    <button
                      type="submit"
                      disabled={!initials}
                      className="rounded-full border border-white/25 px-4 py-3 font-['JetBrains_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.14em] transition-colors hover:border-[#00e9fa] hover:text-[#00e9fa] disabled:opacity-40"
                    >
                      Guardar
                    </button>
                  </form>
                ) : (
                  <p className="mt-6 font-['JetBrains_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.14em] text-[#00e9fa]">✓ Guardado en la clasificación</p>
                )}
                <button
                  onClick={() => api.current.start()}
                  className="mt-4 flex items-center gap-2 rounded-full bg-[#00e9fa] px-6 py-3.5 font-['JetBrains_Mono',ui-monospace,monospace] text-sm font-semibold uppercase tracking-[0.14em] text-[#0c0c0e] transition-transform duration-300 hover:scale-105"
                >
                  ↻ Reintentar
                </button>
              </div>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:hidden">
            <button
              onPointerDown={(e) => {
                e.preventDefault();
                api.current.move(-1);
              }}
              className="glass flex h-14 items-center justify-center rounded-2xl"
              aria-label="Carril izquierdo"
            >
              <Icon.chevronLeft className="size-6" />
            </button>
            <button
              onPointerDown={(e) => {
                e.preventDefault();
                api.current.move(1);
              }}
              className="glass flex h-14 items-center justify-center rounded-2xl"
              aria-label="Carril derecho"
            >
              <Icon.chevronRight className="size-6" />
            </button>
          </div>
          <p className="mt-4 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
            Consejo: los orbes verdes suman 100 puntos. La velocidad no deja de subir.
          </p>
        </div>
      </div>
    </section>
  );
}
