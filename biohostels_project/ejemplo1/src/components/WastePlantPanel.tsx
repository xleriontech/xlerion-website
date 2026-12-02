import { useMemo } from "react";
import {
  PERIOD_META,
  fmt,
  fmtInt,
  genFromWaste,
  rawValue,
  type DriftMap,
  type Period,
  type Villa,
} from "../data/model";
import { Icon } from "./ui";
import { cn } from "../utils/cn";

interface Props {
  villas: Villa[];
  period: Period;
  drift: DriftMap;
  selected: string;
  onSelect: (id: string) => void;
}

const COMMON_AREA_KWH_DAY = 320; // consumo diario de áreas comunes

export default function WastePlantPanel({ villas, period, drift, selected, onSelect }: Props) {
  const days = PERIOD_META[period].days;

  const rows = useMemo(
    () =>
      villas
        .map((v) => {
          const basura = rawValue(v, "basura", period, drift[v.id]);
          const gen = genFromWaste(v, basura);
          return { v, basura, gen };
        })
        .sort((a, b) => b.basura - a.basura),
    [villas, period, drift],
  );

  const totals = useMemo(() => {
    const t = rows.reduce(
      (acc, r) => ({
        basura: acc.basura + r.basura,
        biogas: acc.biogas + r.gen.biogas,
        compost: acc.compost + r.gen.compost,
        reciclado: acc.reciclado + r.gen.reciclado,
        rechazo: acc.rechazo + r.gen.rechazo,
        organico: acc.organico + r.gen.organicoKg,
        reciclable: acc.reciclable + r.gen.reciclableKg,
      }),
      { basura: 0, biogas: 0, compost: 0, reciclado: 0, rechazo: 0, organico: 0, reciclable: 0 },
    );
    return t;
  }, [rows]);

  const coverage = Math.min(1, totals.biogas / (COMMON_AREA_KWH_DAY * days));
  const maxBasura = rows[0]?.basura ?? 1;
  const maxBiogas = Math.max(...rows.map((r) => r.gen.biogas)) || 1;

  /* dona de composición */
  const C = 2 * Math.PI * 40;
  const segs = [
    { frac: totals.organico / (totals.basura || 1), color: "#a5cf62", label: "Orgánico" },
    { frac: totals.reciclable / (totals.basura || 1), color: "#4fc8dd", label: "Reciclable" },
    { frac: totals.rechazo / (totals.basura || 1), color: "#5f7265", label: "Otros / rechazo" },
  ];
  let acc = 0;

  return (
    <div className="card-surface rounded-xl p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-cream-100">
            <Icon name="factory" className="h-5 w-5 text-lime-gen" />
            Planta de Valorización
          </h2>
          <p className="mt-0.5 text-[11.5px] text-cream-500">
            Lo que genera cada depósito de basura · {PERIOD_META[period].label.toLowerCase()}
          </p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-lime-gen/40 bg-lime-gen/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-gen">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-lime-gen" />
          Operando
        </span>
      </div>

      {/* totales */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        {[
          { label: "Biogás", val: totals.biogas, unit: "kWh", color: "#a5cf62", icon: "flame" },
          { label: "Compost", val: totals.compost, unit: "kg", color: "#b9d3ac", icon: "leaf" },
          { label: "Reciclado", val: totals.reciclado, unit: "kg", color: "#4fc8dd", icon: "recycle" },
          { label: "Rechazo", val: totals.rechazo, unit: "kg", color: "#93a898", icon: "trash" },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-bark-600/60 bg-bark-900/60 p-2.5 text-center">
            <Icon name={s.icon} className="mx-auto h-3.5 w-3.5" />
            <div className="mt-1 font-mono text-[15px] font-semibold leading-none tabular-nums" style={{ color: s.color }}>
              {fmt(s.val)}
            </div>
            <div className="mt-0.5 text-[9.5px] text-cream-500">{s.unit} {s.label.toLowerCase()}</div>
          </div>
        ))}
      </div>

      {/* cobertura + dona */}
      <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-4 rounded-lg border border-bark-600/60 bg-bark-900/50 p-3.5">
        <div>
          <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#1e2c22" strokeWidth="13" />
            {segs.map((s, i) => {
              const dash = `${s.frac * C} ${C}`;
              const off = -acc * C;
              acc += s.frac;
              return <circle key={i} cx="50" cy="50" r="40" fill="none" stroke={s.color} strokeWidth="13" strokeDasharray={dash} strokeDashoffset={off} style={{ transition: "stroke-dasharray 0.6s ease" }} />;
            })}
          </svg>
        </div>
        <div className="space-y-1.5">
          {segs.map((s) => (
            <div key={s.label} className="flex items-center gap-2 text-[11.5px]">
              <span className="h-2 w-2 rounded-sm" style={{ background: s.color }} />
              <span className="w-24 text-cream-300">{s.label}</span>
              <span className="font-mono text-cream-100 tabular-nums">{Math.round(s.frac * 100)} %</span>
            </div>
          ))}
          <div className="pt-1 font-mono text-[10.5px] text-cream-700">Σ {fmtInt(totals.basura)} kg depositados</div>
        </div>
      </div>

      {/* cobertura energética */}
      <div className="mt-3 rounded-lg border border-bark-600/60 bg-bark-900/50 p-3.5">
        <div className="flex items-baseline justify-between text-[11.5px]">
          <span className="font-semibold text-cream-300">El biogás cubre las áreas comunes</span>
          <span className="font-mono font-semibold text-lime-gen tabular-nums">{Math.round(coverage * 100)} %</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-bark-700">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${coverage * 100}%`, background: "linear-gradient(90deg,#8db84a,#a5cf62)", boxShadow: "0 0 10px rgba(165,207,98,0.5)" }} />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9.5px] text-cream-700">
          <span>{fmt(totals.biogas)} kWh generados</span>
          <span>demandados {fmtInt(COMMON_AREA_KWH_DAY * days)} kWh</span>
        </div>
      </div>

      {/* ranking por villa */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-cream-500">Depósitos por villa</h3>
          <span className="font-mono text-[10px] text-cream-700">kg basura → kWh biogás</span>
        </div>
        <div className="space-y-1">
          {rows.map(({ v, basura, gen }, i) => {
            const sel = v.id === selected;
            return (
              <button
                key={v.id}
                onClick={() => onSelect(v.id)}
                className={cn(
                  "row-hover w-full rounded-md px-2.5 py-2 text-left",
                  sel ? "border border-moss-300/40 bg-bark-700/60" : "border border-transparent hover:bg-bark-800/70",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="w-4 font-mono text-[10px] text-cream-700">{i + 1}</span>
                    <span className="truncate text-[12.5px] font-semibold text-cream-100">
                      {v.id} · {v.name}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums">
                    <span className="text-clay-400">{fmt(basura)} kg</span>
                    <span className="text-cream-700"> → </span>
                    <span className="text-lime-gen">{fmt(gen.biogas)} kWh</span>
                  </span>
                </div>
                <div className="mt-1.5 space-y-1 pl-6">
                  <div className="h-1.5 overflow-hidden rounded-full bg-bark-700/80">
                    <div className="h-full rounded-full bg-clay-400/90 transition-all duration-700" style={{ width: `${(basura / maxBasura) * 100}%` }} />
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-bark-700/60">
                    <div className="h-full rounded-full bg-lime-gen transition-all duration-700" style={{ width: `${(gen.biogas / maxBiogas) * 100}%`, boxShadow: "0 0 6px rgba(165,207,98,0.6)" }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
