import { useMemo, useState } from "react";
import {
  FACTORS,
  RANGES,
  VILLAS,
  deriveWaste,
  fmt,
  type RangeKey,
  type WasteBreakdown,
} from "../data/villas";
import { Icon, useReveal, type IconName } from "./ui";

type SortKey = "total" | "biogas" | "income";

const SORTS: Array<{ key: SortKey; label: string }> = [
  { key: "total", label: "Residuos" },
  { key: "biogas", label: "Biogás" },
  { key: "income", label: "Ingreso" },
];

export default function WastePanel({
  range,
  selectedId,
  onSelect,
}: {
  range: RangeKey;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("total");
  const revealRef = useReveal<HTMLElement>();

  const rows = useMemo(() => {
    const data = VILLAS.map((villa) => ({ villa, w: deriveWaste(villa, range) }));
    const by: Record<SortKey, (r: { w: WasteBreakdown }) => number> = {
      total: (r) => r.w.total,
      biogas: (r) => r.w.biogasKwh,
      income: (r) => r.w.income,
    };
    return data.sort((a, b) => by[sortKey](b) - by[sortKey](a));
  }, [range, sortKey]);

  const agg = useMemo(() => {
    const sum = { total: 0, organic: 0, recycle: 0, reject: 0, biogasKwh: 0, compostKg: 0, co2Kg: 0, income: 0 };
    rows.forEach(({ w }) => {
      sum.total += w.total;
      sum.organic += w.organic;
      sum.recycle += w.recycle;
      sum.reject += w.reject;
      sum.biogasKwh += w.biogasKwh;
      sum.compostKg += w.compostKg;
      sum.co2Kg += w.co2Kg;
      sum.income += w.income;
    });
    return sum;
  }, [rows]);

  const maxTotal = Math.max(...rows.map((r) => r.w.total));
  const scope = RANGES[range].scope;

  const chips: Array<{ icon: IconName; label: string; value: string; sub?: string; color: string }> = [
    { icon: "bin", label: "Residuos recogidos", value: `${fmt(agg.total, 0)} kg`, sub: `${fmt(agg.reject, 0)} kg a vertedero`, color: "#94A795" },
    { icon: "sprout", label: "Fracción orgánica", value: `${fmt(agg.organic, 0)} kg`, sub: `${fmt((agg.organic / agg.total) * 100, 0)}% del depósito`, color: "#A9D651" },
    { icon: "flame", label: "Biogás generado", value: `${fmt(agg.biogasKwh, 0)} kWh`, sub: `≈ ${fmt(agg.biogasKwh / FACTORS.householdKwhDay, 0)} hogares·día`, color: "#F0B545" },
    { icon: "leaf", label: "Compost producido", value: `${fmt(agg.compostKg, 0)} kg`, sub: "digestato curado", color: "#A9D651" },
    { icon: "leaf", label: "CO₂e evitado", value: `${fmt(agg.co2Kg, 0)} kg`, sub: "vertedero + material virgen", color: "#58C6E4" },
    { icon: "euro", label: "Ingreso estimado", value: `${fmt(agg.income, 2)} €`, sub: "energía + material + compost", color: "#F0B545" },
  ];

  return (
    <section ref={revealRef} className="panel mt-6 overflow-hidden">
      <div className="border-b border-line/60 px-5 py-4 sm:px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-bio/80">
          Planta de valorización · depósitos de basura
        </p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            Lo que genera cada villa <span className="text-mut">· {scope}</span>
          </h2>
          <div className="flex items-center gap-1 rounded-lg border border-line bg-bg1 p-1">
            {SORTS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSortKey(s.key)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-all duration-200 ${
                  sortKey === s.key ? "bg-raise text-ink shadow-sm" : "text-faint hover:text-mut"
                }`}
              >
                <Icon name="sort" size={11} />
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* agregados */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
          {chips.map((c) => (
            <div
              key={c.label}
              className="panel-flat group px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-faint/60"
            >
              <div className="flex items-center gap-1.5 text-faint transition-colors group-hover:text-mut">
                <Icon name={c.icon} size={12} />
                <span className="text-[9.5px] uppercase tracking-wider">{c.label}</span>
              </div>
              <p className="mt-1 font-mono text-[16px] font-semibold leading-none tabular" style={{ color: c.color }}>
                {c.value}
              </p>
              {c.sub && <p className="mt-1 text-[9.5px] text-faint">{c.sub}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* tabla */}
      <div className="px-2 pb-2 pt-1 sm:px-4">
        <div className="hidden grid-cols-[34px_minmax(150px,1.15fr)_minmax(180px,2.2fr)_92px_92px_92px] items-center gap-3 px-3 pb-1 pt-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-faint lg:grid">
          <span>#</span>
          <span>Villa</span>
          <span>Composición del depósito</span>
          <span className="text-right">Biogás</span>
          <span className="text-right">Compost</span>
          <span className="text-right">Ingreso</span>
        </div>

        <ul>
          {rows.map(({ villa, w }, i) => {
            const selected = villa.id === selectedId;
            return (
              <li key={villa.id}>
                <button
                  onClick={() => onSelect(villa.id)}
                  className={`grid w-full grid-cols-[34px_minmax(0,1.15fr)_minmax(0,2.2fr)_92px] items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-left transition-all duration-200 lg:grid-cols-[34px_minmax(150px,1.15fr)_minmax(180px,2.2fr)_92px_92px_92px] ${
                    selected
                      ? "border-volt bg-volt/[0.07]"
                      : "border-transparent hover:bg-raise/50"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular ${
                      i === 0 ? "font-semibold text-volt" : i < 3 ? "text-mut" : "text-faint"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-[13.5px] font-semibold leading-tight">
                      {villa.name}
                    </span>
                    <span className="font-mono text-[9.5px] text-faint">
                      {villa.code} · {fmt(w.total, 1)} kg
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="flex h-2 w-full overflow-hidden rounded-full bg-bg0/70">
                      <span className="meter h-full bg-bio" style={{ width: `${(w.organic / maxTotal) * 100}%` }} />
                      <span className="meter h-full bg-aqua" style={{ width: `${(w.recycle / maxTotal) * 100}%` }} />
                      <span className="meter h-full bg-faint/40" style={{ width: `${(w.reject / maxTotal) * 100}%` }} />
                    </span>
                    <span className="mt-1 hidden font-mono text-[9px] text-faint sm:block">
                      {fmt((villa.organicPct) * 100, 0)}% org · {fmt((villa.recyclePct) * 100, 0)}% rec ·{" "}
                      {fmt((1 - villa.organicPct - villa.recyclePct) * 100, 0)}% rechazo
                    </span>
                  </span>
                  <span className="text-right font-mono text-[12px] font-medium tabular text-volt">
                    {fmt(w.biogasKwh, 1)}
                    <span className="ml-0.5 text-[9px] text-faint">kWh</span>
                  </span>
                  <span className="hidden text-right font-mono text-[12px] tabular text-bio lg:block">
                    {fmt(w.compostKg, 1)}
                    <span className="ml-0.5 text-[9px] text-faint">kg</span>
                  </span>
                  <span className="hidden text-right font-mono text-[12px] tabular text-aqua lg:block">
                    {fmt(w.income, 2)}
                    <span className="ml-0.5 text-[9px] text-faint">€</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/60 px-5 py-3 font-mono text-[10px] text-faint sm:px-6">
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-bio" /> orgánico → biogás</span>
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-aqua" /> reciclable → material</span>
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-faint/60" /> rechazo → vertedero</span>
        <span className="ml-auto">
          Factores: {FACTORS.biogasKwhPerKg.toLocaleString("es-ES")} kWh/kg orgánico · {fmt(FACTORS.compostYield * 100)}% compost ·
          tarifas estimadas
        </span>
      </div>
    </section>
  );
}
