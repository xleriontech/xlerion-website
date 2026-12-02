import { useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import {
  METRIC_META,
  VILLAS,
  fmt,
  genFromWaste,
  rawValue,
  type DriftMap,
  type MetricKey,
  type Villa,
} from "../data/model";
import { cn } from "../utils/cn";

const PLANT_DOOR = { x: 787, y: 480 };

function routePath(v: Villa) {
  const cx = v.plot.x + v.plot.w / 2;
  const bottom = v.plot.y + v.plot.h - 6;
  const mx = (cx + PLANT_DOOR.x) / 2 + 26;
  const my = (bottom + PLANT_DOOR.y) / 2 - 34;
  return `M ${cx} ${bottom} Q ${mx} ${my} ${PLANT_DOOR.x} ${PLANT_DOOR.y}`;
}

const TREES: Array<[number, number, number]> = [
  [62, 238, 1.1], [96, 330, 0.9], [54, 432, 1.2], [112, 520, 1], [172, 586, 1.1], [218, 560, 0.8],
  [900, 66, 1], [948, 112, 1.2], [978, 58, 0.8], [884, 142, 0.9], [452, 92, 0.7], [445, 386, 0.8],
  [500, 578, 1], [566, 604, 0.85], [628, 566, 1.1], [706, 542, 0.9], [766, 588, 1.05], [404, 612, 0.8],
];

interface Hover {
  id: string;
  x: number;
  y: number;
}

interface Props {
  values: Record<string, number>;
  metric: MetricKey;
  selected: string;
  onSelect: (id: string) => void;
  drift: DriftMap;
}

export default function TerrainMap({ values, metric, selected, onSelect, drift }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Hover | null>(null);

  const { min, max } = useMemo(() => {
    const vals = VILLAS.map((v) => values[v.id]);
    return { min: Math.min(...vals), max: Math.max(...vals) };
  }, [values]);

  const color = METRIC_META[metric].color;
  const norm = (val: number) => (max === min ? 0.5 : (val - min) / (max - min || 1));
  const hoverVilla = hover ? VILLAS.find((v) => v.id === hover.id) : null;
  const truckPath = useMemo(() => {
    const v = VILLAS.find((x) => x.id === "V-07")!;
    const cx = v.plot.x + v.plot.w / 2;
    const cy = v.plot.y + v.plot.h / 2;
    return `M ${cx} ${cy} Q ${(cx + PLANT_DOOR.x) / 2 + 30} ${(cy + PLANT_DOOR.y) / 2 - 40} ${PLANT_DOOR.x} ${PLANT_DOOR.y}`;
  }, []);

  const move = (id: string) => (e: ReactMouseEvent) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setHover({ id, x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div ref={wrapRef} className="relative">
      <svg viewBox="0 0 1000 640" className="h-auto w-full select-none" role="img" aria-label="Plano interactivo de terrenos de las villas">
        <defs>
          <linearGradient id="terrainGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#14201733" />
            <stop offset="1" stopColor="#0c130e" />
          </linearGradient>
          <radialGradient id="lakeGrad" cx="0.4" cy="0.35" r="0.9">
            <stop offset="0" stopColor="#1d5b6b" />
            <stop offset="0.7" stopColor="#123d4c" />
            <stop offset="1" stopColor="#0e2f3b" />
          </radialGradient>
          <linearGradient id="solarGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#173a4a" />
            <stop offset="1" stopColor="#0f2833" />
          </linearGradient>
          <pattern id="plantHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" fill="#1a2a1d" />
            <line x1="0" y1="0" x2="0" y2="8" stroke="#2c4432" strokeWidth="2.5" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="1000" height="640" rx="14" fill="url(#terrainGrad)" />
        <rect x="0.5" y="0.5" width="999" height="639" rx="14" fill="none" stroke="#2a3d2f" strokeOpacity="0.6" />

        {/* curvas de nivel */}
        <g fill="none" stroke="#a8c3a0" strokeOpacity="0.07" strokeWidth="1.4">
          <path d="M -20 150 C 200 90, 420 210, 640 150 S 940 60, 1030 130" />
          <path d="M -20 320 C 240 260, 430 380, 660 320 S 950 230, 1030 300" />
          <path d="M -20 500 C 220 440, 460 560, 690 500 S 960 410, 1030 480" />
        </g>

        {/* camino principal */}
        <path d="M 452 644 C 448 580 486 552 482 500 C 478 452 448 428 452 384 C 456 340 500 322 498 276 C 496 232 462 214 470 172 C 476 138 512 128 548 122" fill="none" stroke="#18231b" strokeWidth="22" strokeLinecap="round" />
        <path d="M 452 644 C 448 580 486 552 482 500 C 478 452 448 428 452 384 C 456 340 500 322 498 276 C 496 232 462 214 470 172 C 476 138 512 128 548 122" fill="none" stroke="#3a5140" strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="10 9" />
        <g stroke="#3a5140" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="4 5">
          <path d="M 476 170 L 440 136" fill="none" />
          <path d="M 456 296 L 438 288" fill="none" />
          <path d="M 480 292 L 480 270" fill="none" />
          <path d="M 458 448 L 436 424" fill="none" />
        </g>

        {/* portón de acceso */}
        <g>
          <rect x="438" y="626" width="7" height="14" rx="1.5" fill="#3a5140" />
          <rect x="459" y="626" width="7" height="14" rx="1.5" fill="#3a5140" />
          <text x="452" y="618" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2" fill="#5f7265">PORTÓN DE ACCESO</text>
        </g>

        {/* parque solar */}
        <g transform="translate(44 46)">
          <rect width="196" height="106" rx="8" fill="#101b20" stroke="#4fc8dd" strokeOpacity="0.25" strokeDasharray="5 4" />
          {Array.from({ length: 18 }).map((_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            return <rect key={i} x={12 + col * 30} y={14 + row * 28} width="25" height="22" rx="2" fill="url(#solarGrad)" stroke="#4fc8dd" strokeOpacity="0.3" strokeWidth="0.8" />;
          })}
          <text x="98" y="101" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.6" fill="#4fc8dd" fillOpacity="0.75">PARQUE SOLAR · 84 kWp</text>
        </g>

        {/* bosque */}
        {TREES.map(([x, y, s], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={7.5 * s} fill="#24402c" />
            <circle cx={x - 2.5 * s} cy={y - 2.5 * s} r={5 * s} fill="#2f5138" />
            <circle cx={x + 2 * s} cy={y + 1.5 * s} r={3 * s} fill="#3a5f42" opacity="0.8" />
          </g>
        ))}

        {/* laguna */}
        <g>
          <path d="M 872 462 C 906 430 956 434 980 462 C 1000 486 1000 534 982 568 C 962 606 910 622 872 606 C 836 592 824 550 834 512 C 840 490 856 477 872 462 Z" fill="url(#lakeGrad)" stroke="#4fc8dd" strokeOpacity="0.3" strokeWidth="1.2" />
          <path className="lake-shimmer" d="M 872 500 q 24 -8 52 0" fill="none" stroke="#7fdcec" strokeWidth="1.6" strokeLinecap="round" />
          <path className="lake-shimmer-b" d="M 886 534 q 22 -7 44 0" fill="none" stroke="#7fdcec" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="826" y="546" width="34" height="5" rx="2" fill="#5a4a33" transform="rotate(-24 826 546)" />
          <text x="912" y="586" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontSize="13" fill="#4fc8dd" fillOpacity="0.55">Laguna Los Boldos</text>
        </g>

        {/* rutas de recolección */}
        <g fill="none">
          {VILLAS.map((v) => {
            const active = v.id === selected || hover?.id === v.id;
            return (
              <path
                key={v.id}
                d={routePath(v)}
                className="route-flow"
                stroke="#a5cf62"
                strokeWidth={active ? 2 : 1.2}
                strokeOpacity={active ? 0.75 : metric === "generacion" ? 0.4 : 0.16}
                style={{ transition: "stroke-opacity 0.3s ease, stroke-width 0.3s ease" }}
              />
            );
          })}
        </g>

        {/* planta de valorización */}
        <g>
          <rect x="712" y="392" width="150" height="84" rx="6" fill="url(#plantHatch)" stroke="#a5cf62" strokeOpacity="0.5" strokeWidth="1.4" />
          <rect x="712" y="392" width="150" height="10" rx="4" fill="#22351f" />
          <g transform="translate(838 424)">
            <circle r="12" fill="#101b12" stroke="#a5cf62" strokeOpacity="0.6" />
            <g className="fan-spin" fill="#a5cf62" fillOpacity="0.85">
              <path d="M0 -9 C 4 -5, 4 -2, 0 0 C -4 -2, -4 -5, 0 -9 Z" />
              <path d="M0 -9 C 4 -5, 4 -2, 0 0 C -4 -2, -4 -5, 0 -9 Z" transform="rotate(120)" />
              <path d="M0 -9 C 4 -5, 4 -2, 0 0 C -4 -2, -4 -5, 0 -9 Z" transform="rotate(240)" />
            </g>
            <circle r="2.2" fill="#d4e5c8" />
          </g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={724 + i * 20} y={454} width="15" height="14" rx="2.5" fill={["#a5cf62", "#4fc8dd", "#e0785a"][i]} fillOpacity="0.75" stroke="#0b110d" strokeOpacity="0.5" />
          ))}
          <text x="774" y="430" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.4" fill="#a5cf62" fillOpacity="0.9">PLANTA DE</text>
          <text x="774" y="442" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.4" fill="#a5cf62" fillOpacity="0.9">VALORIZACIÓN</text>
        </g>

        {/* camión de recolección */}
        <g opacity="0.95">
          <animateMotion dur="22s" repeatCount="indefinite" rotate="auto" path={truckPath} />
          <rect x="-9" y="-5.5" width="14" height="11" rx="2" fill="#d4e5c8" stroke="#0b110d" strokeOpacity="0.4" strokeWidth="0.8" />
          <rect x="5" y="-4.5" width="6.5" height="9" rx="1.5" fill="#8fbf6a" stroke="#0b110d" strokeOpacity="0.4" strokeWidth="0.8" />
        </g>

        {/* parcelas */}
        {VILLAS.map((v) => {
          const val = values[v.id];
          const t = norm(val);
          const sel = v.id === selected;
          const cx = v.plot.x + v.plot.w / 2;
          const cy = v.plot.y + v.plot.h / 2;
          const hasPool = v.tags.includes("Piscina");
          return (
            <g
              key={v.id}
              className="plot-group"
              transform={`rotate(${v.plot.r} ${cx} ${cy})`}
              tabIndex={0}
              role="button"
              aria-label={`${v.id} Villa ${v.name}: ${fmt(val)} ${METRIC_META[metric].unit} de ${METRIC_META[metric].label.toLowerCase()}`}
              onClick={() => onSelect(v.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(v.id);
                }
              }}
              onMouseEnter={move(v.id)}
              onMouseMove={move(v.id)}
              onMouseLeave={() => setHover(null)}
            >
              {sel && (
                <>
                  <rect x={v.plot.x - 7} y={v.plot.y - 7} width={v.plot.w + 14} height={v.plot.h + 14} rx="16" fill="none" stroke="#eef4e8" strokeOpacity="0.9" strokeWidth="1.6" />
                  <circle cx={cx} cy={cy} r={Math.min(v.plot.w, v.plot.h) / 2.4} fill="none" stroke={color} strokeWidth="2" className="pulse-ring" />
                </>
              )}
              <rect
                className="plot-rect plot-border"
                x={v.plot.x}
                y={v.plot.y}
                width={v.plot.w}
                height={v.plot.h}
                rx="10"
                fill={color}
                fillOpacity={0.1 + t * 0.52}
                stroke={color}
                strokeOpacity={sel ? 1 : 0.55}
                strokeWidth={sel ? 2 : 1.3}
                strokeDasharray={sel ? undefined : "7 5"}
              />
              {/* piquetes de agrimensor */}
              <g stroke="#cbd9c2" strokeOpacity="0.55" strokeWidth="1.6">
                <path d={`M ${v.plot.x - 4} ${v.plot.y + 6} v -6 a 4 4 0 0 1 4 -4 h 6`} fill="none" transform="translate(0 4)" />
                <path d={`M ${v.plot.x + v.plot.w - 6} ${v.plot.y - 4} h 6 a 4 4 0 0 1 4 4 v 6`} fill="none" transform="translate(0 4)" />
              </g>
              {/* casita */}
              <g transform={`translate(${v.plot.x + 14} ${v.plot.y + 14})`} opacity="0.9">
                <path d="M0 8 L9 0 L18 8 v10 H0 Z" fill="#0b110d" fillOpacity="0.65" stroke={color} strokeOpacity="0.9" strokeWidth="1.3" />
                <rect x="7" y="11" width="4.5" height="7" fill={color} fillOpacity="0.85" />
              </g>
              {hasPool && (
                <rect x={v.plot.x + v.plot.w - 42} y={v.plot.y + v.plot.h - 46} width="28" height="16" rx="4" fill="#4fc8dd" fillOpacity="0.5" stroke="#4fc8dd" strokeOpacity="0.8" strokeWidth="1" />
              )}
              <text x={v.plot.x + v.plot.w - 12} y={v.plot.y + 26} textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="14.5" fontWeight="600" fill="#eef4e8">{v.id}</text>
              <text x={v.plot.x + v.plot.w - 12} y={v.plot.y + 39} textAnchor="end" fontFamily="Manrope, sans-serif" fontSize="10.5" fontWeight="600" fill="#93a898">Villa {v.name} · {v.area.toLocaleString("es-ES")} m²</text>
              {/* chip de valor */}
              <g>
                <rect x={v.plot.x + 12} y={v.plot.y + v.plot.h - 26} width="88" height="18" rx="5" fill="#0b110d" fillOpacity="0.78" stroke={color} strokeOpacity="0.45" strokeWidth="0.8" />
                <circle cx={v.plot.x + 22} cy={v.plot.y + v.plot.h - 17} r="2.6" fill={color} />
                <text x={v.plot.x + 30} y={v.plot.y + v.plot.h - 13} fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="500" fill={color}>
                  {fmt(val, metric === "agua")} {METRIC_META[metric].unit}
                </text>
              </g>
            </g>
          );
        })}

        {/* brújula + escala */}
        <g transform="translate(958 44)">
          <circle r="17" fill="#101b14" stroke="#3a5140" />
          <path d="M0 -11 L4 5 L0 2 L-4 5 Z" fill="#e0785a" />
          <text y="-22" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#cbd9c2">N</text>
        </g>
        <g transform="translate(40 618)" stroke="#5f7265" strokeWidth="1.4">
          <line x1="0" y1="0" x2="90" y2="0" />
          <line x1="0" y1="-4" x2="0" y2="4" />
          <line x1="45" y1="-3" x2="45" y2="3" />
          <line x1="90" y1="-4" x2="90" y2="4" />
          <text x="45" y="-8" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#5f7265" stroke="none">30 m</text>
        </g>
      </svg>

      {/* tooltip */}
      {hoverVilla && hover && (
        <div
          className="pointer-events-none absolute z-20 w-52 rounded-md border border-bark-600 bg-bark-950/95 p-3 shadow-xl shadow-black/50"
          style={{
            left: Math.min(hover.x + 14, (wrapRef.current?.clientWidth ?? 400) - 216),
            top: Math.max(hover.y - 10, 4),
          }}
        >
          <div className="mb-0.5 font-display text-sm font-semibold text-cream-100">Villa {hoverVilla.name}</div>
          <div className="mb-2 text-[11px] text-cream-500">
            {hoverVilla.id} · Sector {hoverVilla.sector} · {hoverVilla.guests}/{hoverVilla.capacity} huéspedes
          </div>
          <div className="space-y-1">
            {(["energia", "agua", "basura"] as const).map((m) => (
              <div key={m} className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-cream-300">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: METRIC_META[m].color }} />
                  {METRIC_META[m].label}
                </span>
                <span className="font-mono text-cream-100">
                  {fmt(rawValue(hoverVilla, m, "hoy", drift[hoverVilla.id]), m === "agua")} {METRIC_META[m].unit}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-bark-600/60 pt-1 text-[11px]">
              <span className="flex items-center gap-1.5 text-cream-300">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-gen" />
                Genera (biogás)
              </span>
              <span className="font-mono text-lime-gen">{fmt(genFromWaste(hoverVilla, rawValue(hoverVilla, "basura", "hoy", drift[hoverVilla.id])).biogas)} kWh</span>
            </div>
          </div>
          <div className={cn("mt-2 text-center text-[10px] font-medium uppercase tracking-wider", "text-cream-700")}>Clic para inspeccionar</div>
        </div>
      )}
    </div>
  );
}
