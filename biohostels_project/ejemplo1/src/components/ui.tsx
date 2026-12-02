import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

/* ---------- Iconos ---------- */
const PATHS: Record<string, ReactNode> = {
  bolt: <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" />,
  drop: <path d="M12 2.7S5.5 10 5.5 14.6a6.5 6.5 0 0 0 13 0C18.5 10 12 2.7 12 2.7Zm-2 12.1a.9.9 0 0 1 1.8 0c0 1.2-.6 2.3-1.7 2.9a.9.9 0 1 1-.9-1.6c.5-.3.8-.8.8-1.3Z" />,
  trash: <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 12.2a1.8 1.8 0 0 1-1.8 1.8H8.8A1.8 1.8 0 0 1 7 21.2L6 9Zm4 2v9h1.4v-9H10Zm2.9 0v9h1.4v-9h-1.4Z" />,
  leaf: <path d="M20 4c-7.5.3-13 2.3-14.9 7.4-1 2.7-.6 5.5.6 7.7 1.5-4.4 4.6-7.5 8.9-9.3-3.5 2.4-6.2 5.6-7.2 10.4.9.5 2.2.8 3.6.8 7 0 9.6-5.6 9-17Z" />,
  flame: <path d="M12 2s.8 2.6-.9 5C9.5 9.3 7 10.6 7 14.4 7 18 9.2 21 12.2 21c3.2 0 5.3-2.4 5.3-5.6 0-2.7-1.6-4-2.4-5.7-.4 1-1 1.7-1.9 2.1.4-2.9-.2-7-1.2-9.8Zm.1 17c-1.4 0-2.4-1-2.4-2.4 0-1.5 1-2.1 1.9-3.1.8.9 3 1.7 3 3.2 0 1.3-1.1 2.3-2.5 2.3Z" />,
  recycle: <path d="M7.2 8.6 9 5.4a1.7 1.7 0 0 1 3 0l1.5 2.7-1.7 1-1.3-2.4-2 3.5-1.3-.6Zm9.4 1 1.9 3.3c.5.8-.1 1.9-1.1 1.9h-3v-2h2.7l-1.9-3.2 1.4-1ZM9.7 15.2v2H6.6c-1 0-1.6-1.1-1.1-1.9l1.5-2.6 1.7 1-.9 1.5h1.9Z" />,
  users: <path d="M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.9 0-5.5 1.6-5.5 3.8V19h11v-2.2c0-2.2-2.6-3.8-5.5-3.8Zm7-2a2.7 2.7 0 1 0-1.6-4.9 5 5 0 0 1 .3 4.1c.4.5.8.8 1.3.8Zm.6 2.2c-.5 0-1 .1-1.4.2 1.2.9 1.9 2 1.9 3.4V19H21v-1.9c0-2-2.1-3.9-4.9-3.9Z" />,
  ruler: <path d="m3.4 14.6 11-11a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8l-11 11a2 2 0 0 1-2.8 0l-3.2-3.2a2 2 0 0 1 0-2.8Zm11-8.4 1.7 1.7-1.4 1.4-1.7-1.7-1.4 1.4 1.7 1.7-1.4 1.4-1.7-1.7-1.4 1.4 1.7 1.7-1.4 1.4-1.7-1.7-1.6 1.6 2.6 2.6 9.8-9.8-2.6-2.6-1.2 1.3Z" />,
  gauge: <path d="M12 4a9 9 0 0 0-9 9c0 1.9.6 3.7 1.6 5.2L6 17.1A7 7 0 1 1 19 13h2a9 9 0 0 0-9-9Zm1 5.6-4 4.9 1.5 1.3 4-4.9a2 2 0 1 0-1.5-1.3Z" />,
  sun: <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5 1.5 3h-3L12 2Zm0 20-1.5-3h3L12 22ZM2 12l3-1.5v3L2 12Zm20 0-3 1.5v-3l3 1.5ZM4.9 4.9l3 1.2-2.1 2.1-1.2-3 .3-.3Zm14.2 14.2-3-1.2 2.1-2.1 1.2 3-.3.3Zm0-14.2.3.3-1.2 3-2.1-2.1 3-1.2ZM4.9 19.1l-.3-.3 1.2-3 2.1 2.1-3 1.2Z" />,
  arrowUp: <path d="M12 4 5 11h4v9h6v-9h4L12 4Z" />,
  arrowDown: <path d="M12 20l7-7h-4V4H9v9H5l7 7Z" />,
  pin: <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />,
  factory: <path d="M3 21V9l5 3V9l5 3V9l6 3.6V21H3Zm12-8h2v2h-2v-2Zm-4 0h2v2h-2v-2Zm-4 0h2v2H7v-2Zm11-9h2v5h-2V4Z" />,
};

export function Icon({ name, className, filled = true }: { name: keyof typeof PATHS | string; className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4 shrink-0", className)} fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} strokeWidth={1.8} strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

/* ---------- Scroll reveal ---------- */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Sparkline ---------- */
export function Sparkline({ data, color, highlight = 1, className }: { data: number[]; color: string; highlight?: number; className?: string }) {
  const { line, area, lastX, lastY } = useMemo(() => {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const span = max - min || 1;
    const pts = data.map((v, i) => [(i / (data.length - 1)) * 100, 30 - ((v - min) / span) * 26 + 1] as const);
    const line = pts.map((p) => p.join(",")).join(" ");
    const area = `M0,32 L${line.replace(/ /g, " L")} L100,32 Z`;
    return { line, area, lastX: pts[pts.length - 1][0], lastY: pts[pts.length - 1][1] };
  }, [data]);
  return (
    <div className={cn("relative h-9 w-full", className)}>
      <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={area} fill={color} opacity={0.13} />
        {highlight > 1 && (
          <rect x={100 - (highlight / data.length) * 100} y={0} width={(highlight / data.length) * 100} height={32} fill={color} opacity={0.07} />
        )}
        <polyline points={line} fill="none" stroke={color} strokeWidth={1.6} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <span
        className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ left: `${lastX}%`, top: `${(lastY / 32) * 100}%`, background: color, boxShadow: `0 0 6px ${color}` }}
      />
    </div>
  );
}

/* ---------- Barra de capacidad ---------- */
export function GaugeBar({ pct, color }: { pct: number; color: string }) {
  const clamped = Math.min(pct, 1.25);
  const over = pct > 1;
  return (
    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-cream-100/8">
      <div
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${(clamped / 1.25) * 100}%`, background: over ? "#e0785a" : color, boxShadow: `0 0 8px ${over ? "#e0785a" : color}66` }}
      />
      <span className="absolute inset-y-0 w-px bg-cream-100/40" style={{ left: `${(1 / 1.25) * 100}%` }} />
    </div>
  );
}

/* ---------- Etiqueta de variación ---------- */
export function DeltaTag({ value, goodWhenUp = false, className }: { value: number | null; goodWhenUp?: boolean; className?: string }) {
  if (value === null) return <span className={cn("font-mono text-[11px] text-cream-700", className)}>—</span>;
  const up = value >= 0;
  const good = goodWhenUp ? up : !up;
  return (
    <span
      className={cn("inline-flex items-center gap-0.5 rounded-sm px-1.5 py-0.5 font-mono text-[11px] font-medium", className)}
      style={{
        color: good ? "#a5cf62" : "#e0785a",
        background: good ? "rgba(165,207,98,0.1)" : "rgba(224,120,90,0.1)",
      }}
    >
      <Icon name={up ? "arrowUp" : "arrowDown"} className="h-2.5 w-2.5" />
      {Math.abs(value * 100).toFixed(1).replace(".", ",")} %
    </span>
  );
}

/* ---------- Ticker ---------- */
export interface TickerItem {
  tone: "warn" | "ok" | "info";
  text: string;
}
const TONE_COLOR: Record<TickerItem["tone"], string> = { warn: "#e0785a", ok: "#a5cf62", info: "#4fc8dd" };

export function Ticker({ items }: { items: TickerItem[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="ticker-mask border-y border-bark-600/50 bg-bark-900/80">
      <div className="ticker-track flex items-center gap-12 py-2 pl-6">
        {doubled.map((it, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap text-xs text-cream-300">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: TONE_COLOR[it.tone], boxShadow: `0 0 6px ${TONE_COLOR[it.tone]}` }} />
            {it.text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Fondo topográfico ---------- */
export function TopoBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 12% -5%, rgba(111,174,78,0.1), transparent 60%), radial-gradient(800px 600px at 105% 30%, rgba(79,200,221,0.07), transparent 55%), radial-gradient(700px 500px at 50% 115%, rgba(242,178,62,0.06), transparent 60%)",
        }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-[0.05]" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 800">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M -50 ${180 + i * 90} C 200 ${120 + i * 90}, 340 ${260 + i * 90}, 600 ${200 + i * 90} S 1000 ${90 + i * 90}, 1250 ${170 + i * 90}`}
            fill="none"
            stroke="#b9d3ac"
            strokeWidth="1.2"
          />
        ))}
      </svg>
    </div>
  );
}

/* ---------- Reloj ---------- */
export function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const hora = now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const fecha = now.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  return (
    <div className="hidden text-right leading-tight md:block">
      <div className="font-mono text-sm font-medium tracking-wider text-cream-100 tabular-nums">{hora}</div>
      <div className="text-[11px] capitalize text-cream-500">{fecha}</div>
    </div>
  );
}
