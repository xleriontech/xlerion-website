import { useRef, useState } from "react";
import {
  METRICS,
  RANGES,
  VILLAS,
  fmt,
  hexLerp,
  statusFor,
  STATUS,
  valueFor,
  type MetricKey,
  type RangeKey,
  type Villa,
} from "../data/villas";

const BASE_FILL = "#17251c";

const TREES: Array<[number, number, number]> = [
  [36, 110, 7], [238, 100, 6], [240, 250, 7], [432, 120, 6], [430, 260, 7],
  [818, 120, 6], [816, 250, 7], [436, 470, 6], [240, 480, 7], [596, 200, 6],
  [630, 340, 7], [790, 330, 6], [660, 390, 6], [520, 380, 5], [140, 396, 6],
  [330, 402, 5], [700, 396, 6], [880, 380, 6], [946, 470, 6], [660, 560, 5],
];

const ROAD_MAIN = "M 26 388 C 200 360, 330 402, 500 382 S 800 356, 974 390";
const ROADS_V = ["M 238 42 L 238 382", "M 432 38 L 432 562", "M 816 42 L 816 384"];

interface TooltipState {
  villa: Villa;
  x: number;
  y: number;
  flip: boolean;
}

export default function MapView({
  metric,
  range,
  values,
  max,
  avg,
  selectedId,
  onSelect,
}: {
  metric: MetricKey;
  range: RangeKey;
  values: Record<string, number>;
  max: number;
  avg: number;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<TooltipState | null>(null);
  const meta = METRICS[metric];

  const handleMove = (villa: Villa) => (e: React.MouseEvent) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTip({ villa, x, y, flip: x > rect.width * 0.62 });
  };

  return (
    <div className="panel relative overflow-hidden">
      {/* cabecera del plano */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 px-5 py-3.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
            Plano del terreno · capa activa
          </p>
          <h2 className="font-display text-lg font-bold leading-tight">
            Consumo de <span style={{ color: meta.color }}>{meta.label.toLowerCase()}</span>{" "}
            <span className="text-mut">· {RANGES[range].scope}</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-mut">
          <span className="rounded-md border border-line bg-bg1 px-2.5 py-1">
            media <span className="tabular text-ink">{fmt(avg, meta.decimals)} {meta.unit}</span>
          </span>
          <span className="rounded-md border border-line bg-bg1 px-2.5 py-1">
            máx <span className="tabular text-ink">{fmt(max, meta.decimals)} {meta.unit}</span>
          </span>
        </div>
      </div>

      <div ref={wrapRef} className="relative">
        <svg viewBox="0 0 1000 620" className="block h-auto w-full select-none" role="img" aria-label="Plano interactivo de las villas">
          <defs>
            <radialGradient id="lakeGrad" cx="45%" cy="40%" r="75%">
              <stop offset="0%" stopColor="#17475A" />
              <stop offset="100%" stopColor="#0F2E3C" />
            </radialGradient>
            <pattern id="compostHatch" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <rect width="7" height="7" fill="#182419" />
              <line x1="0" y1="0" x2="0" y2="7" stroke="#3d4f2e" strokeWidth="2.4" />
            </pattern>
          </defs>

          {/* fondo */}
          <rect x="0" y="0" width="1000" height="620" fill="#0E1610" />

          {/* curvas de nivel */}
          <g fill="none" stroke="#1D2B21" strokeWidth="1.1" opacity="0.9">
            <path d="M -20 90 C 160 40, 340 130, 520 84 S 860 30, 1020 92" />
            <path d="M -20 160 C 180 110, 360 200, 560 150 S 880 100, 1020 168" />
            <path d="M -20 250 C 140 210, 300 280, 470 250 S 820 190, 1020 250" opacity="0.7" />
            <path d="M -20 520 C 200 480, 420 560, 640 520 S 880 470, 1020 522" />
            <path d="M -20 585 C 240 545, 480 615, 720 575 S 920 540, 1020 584" opacity="0.7" />
          </g>

          {/* laguna */}
          <g>
            <path
              d="M 606 238 C 646 212, 732 208, 770 238 C 802 263, 796 302, 752 317 C 706 332, 642 327, 612 303 C 587 283, 580 256, 606 238 Z"
              fill="url(#lakeGrad)"
              stroke="#2B6B80"
              strokeWidth="1.4"
            />
            <path d="M 640 262 q 22 -8 44 0 M 668 288 q 20 -7 40 0" fill="none" stroke="#3E8CA3" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
            <text x="672" y="276" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2" fill="#58C6E4" opacity="0.65">
              LAGUNA
            </text>
          </g>

          {/* caminos */}
          <g fill="none" strokeLinecap="round">
            <path d={ROAD_MAIN} stroke="#212E24" strokeWidth="17" />
            {ROADS_V.map((d) => (
              <path key={d} d={d} stroke="#212E24" strokeWidth="13" />
            ))}
            <path d="M 830 388 L 830 424" stroke="#212E24" strokeWidth="12" />
            <path d={ROAD_MAIN} stroke="#39493B" strokeWidth="1.2" strokeDasharray="9 12" opacity="0.6" />
          </g>

          {/* ruta de recolección animada hacia la planta */}
          <path
            d="M 26 388 C 200 360, 330 402, 500 382 S 800 356, 974 390 L 830 392 L 830 430"
            fill="none"
            stroke="#A9D651"
            strokeWidth="1.6"
            opacity="0.5"
            className="route-anim"
          />
          <circle r="4" fill="#A9D651" opacity="0.9">
            <animateMotion dur="17s" repeatCount="indefinite" path={ROAD_MAIN} />
          </circle>
          <circle r="2.2" fill="#E9F0E4" opacity="0.8">
            <animateMotion dur="17s" begin="-8.5s" repeatCount="indefinite" path={ROAD_MAIN} />
          </circle>

          {/* árboles */}
          <g>
            {TREES.map(([x, y, r], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={r} fill="#1D3222" />
                <circle cx={x - r * 0.25} cy={y - r * 0.3} r={r * 0.45} fill="#27422C" />
              </g>
            ))}
          </g>

          {/* parcelas */}
          {VILLAS.map((v) => {
            const val = values[v.id];
            const t = max > 0 ? val / max : 0;
            const fill = hexLerp(BASE_FILL, meta.color, Math.pow(t, 0.72));
            const selected = v.id === selectedId;
            const accent = meta.color;
            return (
              <g
                key={v.id}
                className="group cursor-pointer"
                onClick={() => onSelect(v.id)}
                onMouseMove={handleMove(v)}
                onMouseLeave={() => setTip(null)}
                aria-label={`Villa ${v.name}`}
              >
                <polygon
                  points={v.plot}
                  fill={fill}
                  fillOpacity={selected ? 0.95 : 0.82}
                  stroke={selected ? accent : "rgba(233,240,228,0.18)"}
                  strokeWidth={selected ? 2 : 1.1}
                  className="transition-all duration-200 group-hover:brightness-[1.45]"
                />
                {selected && (
                  <polygon points={v.plot} fill="none" stroke={accent} strokeWidth="1.2" strokeDasharray="4 6" className="sel-ring" />
                )}
                {/* edificación */}
                <polygon points={v.bld} fill="#0C120E" stroke="rgba(233,240,228,0.28)" strokeWidth="1" />
                <line
                  x1={parseFloat(v.bld.split(" ")[0].split(",")[0])}
                  y1={(parseFloat(v.bld.split(" ")[0].split(",")[1]) + parseFloat(v.bld.split(" ")[3].split(",")[1])) / 2}
                  x2={parseFloat(v.bld.split(" ")[1].split(",")[0])}
                  y2={(parseFloat(v.bld.split(" ")[1].split(",")[1]) + parseFloat(v.bld.split(" ")[2].split(",")[1])) / 2}
                  stroke="rgba(233,240,228,0.16)"
                  strokeWidth="1"
                />
                {/* etiquetas */}
                <text x={v.label[0]} y={v.label[1] - 15} fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.5" fill="#7C907E">
                  {v.code} · {v.beds}D
                </text>
                <text x={v.label[0]} y={v.label[1]} fontFamily="Bricolage Grotesque, sans-serif" fontSize="13" fontWeight="700" fill="#E9F0E4">
                  {v.name}
                </text>
                <text x={v.label[0]} y={v.label[1] + 14} fontFamily="IBM Plex Mono, monospace" fontSize="10" fill={accent}>
                  {fmt(val, meta.decimals)} {meta.unit}
                </text>
              </g>
            );
          })}

          {/* planta de valorización */}
          <g>
            <rect x="700" y="420" width="266" height="142" rx="8" fill="#131E14" stroke="#A9D651" strokeOpacity="0.4" strokeWidth="1.3" strokeDasharray="6 5" />
            <text x="714" y="440" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2.4" fill="#A9D651" opacity="0.9">
              PLANTA DE VALORIZACIÓN
            </text>
            {/* digestores de biogás */}
            <circle cx="744" cy="486" r="17" fill="#182419" stroke="#4C6234" strokeWidth="1.3" />
            <circle cx="744" cy="486" r="8" fill="#A9D651" opacity="0.5" className="tank-glow" />
            <circle cx="786" cy="486" r="17" fill="#182419" stroke="#4C6234" strokeWidth="1.3" />
            <circle cx="786" cy="486" r="8" fill="#A9D651" opacity="0.5" className="tank-glow" style={{ animationDelay: "1.3s" }} />
            <text x="765" y="524" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#7C907E">
              BIODIGESTORES
            </text>
            {/* nave de depósitos */}
            <rect x="826" y="452" width="122" height="44" rx="4" fill="#182419" stroke="#3A4C3C" strokeWidth="1.2" />
            <path d="M 826 463 h 122 M 826 485 h 122" stroke="#2A3A2C" strokeWidth="1" />
            <text x="887" y="478" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.6" fill="#94A795">
              DEPÓSITOS
            </text>
            {/* zona de compost */}
            <rect x="826" y="508" width="122" height="38" rx="4" fill="url(#compostHatch)" stroke="#3A4C3C" strokeWidth="1.2" />
            <text x="887" y="531" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.6" fill="#94A795">
              COMPOSTAJE
            </text>
          </g>

          {/* norte y escala */}
          <g>
            <path d="M 952 22 L 958 44 L 952 39 L 946 44 Z" fill="#94A795" />
            <text x="952" y="58" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#94A795">N</text>
          </g>
          <g fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#7C907E">
            <rect x="30" y="592" width="30" height="4" fill="#94A795" />
            <rect x="60" y="592" width="30" height="4" fill="#3A4C3C" />
            <rect x="90" y="592" width="30" height="4" fill="#94A795" />
            <text x="30" y="586">0</text>
            <text x="86" y="586">20</text>
            <text x="114" y="586">40 m</text>
          </g>

          {/* marco y marcas de recorte */}
          <rect x="6" y="6" width="988" height="608" fill="none" stroke="rgba(64,88,68,0.4)" strokeWidth="1" />
          <g stroke="#5F7361" strokeWidth="1.4">
            <path d="M 6 22 V 6 H 22 M 978 6 H 994 V 22 M 994 598 V 614 H 978 M 22 614 H 6 V 598" fill="none" />
          </g>
        </svg>

        {/* tooltip */}
        {tip && (
          <div
            className="pointer-events-none absolute z-20 w-[218px] rounded-lg border border-line bg-bg0/95 p-3 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-sm"
            style={{
              left: tip.flip ? tip.x - 232 : tip.x + 14,
              top: Math.max(8, tip.y - 30),
            }}
          >
            <div className="mb-1.5 flex items-baseline justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-faint">{tip.villa.code}</span>
              <span className="font-mono text-[10px] text-mut">{tip.villa.type}</span>
            </div>
            <p className="font-display text-base font-bold leading-none">{tip.villa.name}</p>
            <div className="mt-2 space-y-1 border-t border-line/70 pt-2 font-mono text-[11px]">
              {(Object.keys(METRICS) as MetricKey[]).map((k) => {
                const m = METRICS[k];
                const val = valueFor(tip.villa, k, range);
                const active = k === metric;
                return (
                  <div key={k} className="flex items-center justify-between">
                    <span className={active ? "text-ink" : "text-faint"}>{m.label}</span>
                    <span className="tabular" style={{ color: active ? m.color : "#94A795" }}>
                      {fmt(val, m.decimals)} {m.unit}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex items-center gap-1.5 border-t border-line/70 pt-2 text-[10px] font-mono">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: STATUS[statusFor(values[tip.villa.id], avg)].color }} />
              <span className="text-mut">{STATUS[statusFor(values[tip.villa.id], avg)].label} vs. media</span>
            </div>
          </div>
        )}
      </div>

      {/* leyenda */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line/60 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-faint">Intensidad</span>
          <span className="font-mono text-[10px] text-mut">0</span>
          <span
            className="h-2 w-36 rounded-full"
            style={{ background: `linear-gradient(90deg, ${BASE_FILL}, ${meta.color})` }}
          />
          <span className="font-mono text-[10px] tabular text-mut">{fmt(max, meta.decimals)} {meta.unit}</span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[10px] text-mut">
          {(Object.keys(STATUS) as Array<keyof typeof STATUS>).map((k) => (
            <span key={k} className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: STATUS[k].color }} />
              {STATUS[k].label}
            </span>
          ))}
        </div>
        <div className="ml-auto hidden items-center gap-2 font-mono text-[10px] text-faint md:flex">
          <span className="inline-block h-0 w-6 border-t border-dashed border-bio/60" />
          ruta de recolección · clic en parcela para inspeccionar
        </div>
      </div>
    </div>
  );
}
