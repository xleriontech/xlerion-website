import {
  METRIC_META,
  PERIOD_META,
  capacityOf,
  deltaVsPrev,
  fmt,
  genFromWaste,
  rawValue,
  type BaseMetric,
  type Drift,
  type Period,
  type Villa,
} from "../data/model";
import { DeltaTag, GaugeBar, Icon, Sparkline } from "./ui";

const ICONS: Record<BaseMetric, string> = { energia: "bolt", agua: "drop", basura: "trash" };

interface Props {
  villa: Villa;
  period: Period;
  drift: Drift;
}

export default function VillaPanel({ villa, period, drift }: Props) {
  const days = PERIOD_META[period].days;
  const periodLabel = PERIOD_META[period].label.toLowerCase();

  return (
    <div className="card-surface rounded-xl p-5">
      {/* cabecera de la villa */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="rounded-sm border border-bark-600 bg-bark-800 px-1.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-cream-300">{villa.id}</span>
            <span className="flex items-center gap-1 text-[11px] text-cream-500">
              <Icon name="pin" className="h-3 w-3" />
              Sector {villa.sector}
            </span>
          </div>
          <h2 className="font-display text-[26px] font-bold leading-tight text-cream-100">
            Villa <em className="not-italic text-moss-200">{villa.name}</em>
          </h2>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {villa.tags.map((t) => (
              <span key={t} className="rounded-full border border-bark-600/80 bg-bark-800/70 px-2 py-0.5 text-[10.5px] font-medium text-cream-300">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="shrink-0 rounded-lg border border-bark-600/70 bg-bark-800/60 px-3 py-2 text-center">
          <div className="flex items-center justify-center gap-1 font-mono text-lg font-semibold text-cream-100">
            <Icon name="users" className="h-4 w-4 text-aqua-400" />
            {villa.guests}
            <span className="text-cream-700">/{villa.capacity}</span>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-cream-500">huéspedes</div>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-1.5 text-[11.5px] text-cream-500">
        <Icon name="ruler" className="h-3.5 w-3.5" />
        Terreno de <span className="font-mono text-cream-300">{villa.area.toLocaleString("es-ES")} m²</span>
        <span className="text-bark-500">·</span>
        consumo {periodLabel === "hoy" ? "de hoy (en vivo)" : `acumulado · ${periodLabel}`}
      </div>

      {/* métricas */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {(Object.keys(ICONS) as BaseMetric[]).map((m) => {
          const value = rawValue(villa, m, period, drift);
          const delta = deltaVsPrev(villa, m, period, drift);
          const cap = capacityOf(villa, m) * days;
          const meta = METRIC_META[m];
          return (
            <div key={m} className="group rounded-lg border border-bark-600/60 bg-bark-900/60 p-3 transition-colors duration-200 hover:border-bark-500">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: meta.color }}>
                  <Icon name={ICONS[m]} className="h-3.5 w-3.5" />
                  {meta.short}
                </span>
                <DeltaTag value={delta} />
              </div>
              <div className="mt-1.5 font-mono text-[21px] font-semibold leading-none text-cream-100 tabular-nums">
                {fmt(value, m === "agua")}
                <span className="ml-1 text-[11px] font-normal text-cream-500">{meta.unit}</span>
              </div>
              <div className="mt-2.5">
                <GaugeBar pct={value / cap} color={meta.color} />
                <div className="mt-1 flex justify-between font-mono text-[9.5px] text-cream-700">
                  <span>cap. {fmt(cap, m === "agua")}</span>
                  <span>{Math.round((value / cap) * 100)}%</span>
                </div>
              </div>
              <div className="mt-2">
                <Sparkline data={villa.hist[m]} color={meta.color} highlight={period === "7d" ? 7 : period === "30d" ? 30 : 1} />
                <div className="text-[9.5px] text-cream-700">últimos 30 días</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* aporte a la planta */}
      {(() => {
        const basura = rawValue(villa, "basura", period, drift);
        const gen = genFromWaste(villa, basura);
        const valorizado = 1 - gen.rechazo / (basura || 1);
        return (
          <div className="mt-3 rounded-lg border border-lime-gen/30 bg-lime-gen/5 p-3.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-lime-gen">
                <Icon name="flame" className="h-4 w-4" />
                Su depósito genera en la planta
              </span>
              <span className="font-mono text-[11px] text-cream-300">{Math.round(valorizado * 100)} % valorizado</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-bark-900/70 px-2 py-2">
                <div className="font-mono text-base font-semibold text-lime-gen tabular-nums">{fmt(gen.biogas)}</div>
                <div className="text-[10px] text-cream-500">kWh biogás</div>
              </div>
              <div className="rounded-md bg-bark-900/70 px-2 py-2">
                <div className="font-mono text-base font-semibold text-moss-300 tabular-nums">{fmt(gen.compost)}</div>
                <div className="text-[10px] text-cream-500">kg compost</div>
              </div>
              <div className="rounded-md bg-bark-900/70 px-2 py-2">
                <div className="font-mono text-base font-semibold text-aqua-400 tabular-nums">{fmt(gen.reciclado)}</div>
                <div className="text-[10px] text-cream-500">kg reciclados</div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
