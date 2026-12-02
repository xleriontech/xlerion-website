import {
  METRICS,
  RANGES,
  deriveWaste,
  fmt,
  seriesFor,
  statusFor,
  STATUS,
  valueFor,
  type MetricKey,
  type RangeKey,
  type Villa,
} from "../data/villas";
import { Icon, Sparkline } from "./ui";

export default function VillaDetail({
  villa,
  range,
  metric,
  avgs,
  maxs,
  onStep,
}: {
  villa: Villa;
  range: RangeKey;
  metric: MetricKey;
  avgs: Record<MetricKey, number>;
  maxs: Record<MetricKey, number>;
  onStep: (delta: number) => void;
}) {
  const waste = deriveWaste(villa, range);
  const st = STATUS[statusFor(valueFor(villa, metric, range), avgs[metric])];
  const scope = RANGES[range].scope;

  return (
    <aside className="panel flex h-full flex-col overflow-hidden">
      {/* identidad de la villa */}
      <div key={villa.id + range} className="detail-anim flex grow flex-col">
        <div className="border-b border-line/60 px-5 pb-4 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-line bg-bg1 px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-mut">
                {villa.code}
              </span>
              <span
                className="flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px]"
                style={{ color: st.color, background: `${st.color}1a`, border: `1px solid ${st.color}44` }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: st.color }} />
                {st.label}
              </span>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => onStep(-1)}
                aria-label="Villa anterior"
                className="rounded-md border border-line bg-bg1 p-1.5 text-mut transition-colors hover:border-faint hover:text-ink"
              >
                <Icon name="chevronL" size={13} />
              </button>
              <button
                onClick={() => onStep(1)}
                aria-label="Villa siguiente"
                className="rounded-md border border-line bg-bg1 p-1.5 text-mut transition-colors hover:border-faint hover:text-ink"
              >
                <Icon name="chevronR" size={13} />
              </button>
            </div>
          </div>
          <h3 className="mt-2.5 font-display text-[26px] font-bold leading-none tracking-tight">
            Villa {villa.name}
          </h3>
          <p className="mt-1.5 text-[12px] text-mut">
            {villa.type} · {fmt(villa.area)} m² de parcela · {villa.beds} dormitorios
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <Icon name="users" size={13} className="text-faint" />
            <div className="h-1.5 grow overflow-hidden rounded-full bg-bg1">
              <div className="meter h-full rounded-full bg-aqua/80" style={{ width: `${villa.occupancy}%` }} />
            </div>
            <span className="font-mono text-[10px] tabular text-mut">{villa.occupancy}% ocupación</span>
          </div>
        </div>

        {/* métricas */}
        <div className="space-y-3 px-5 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
            Lecturas · {scope}
          </p>
          {(Object.keys(METRICS) as MetricKey[]).map((k) => {
            const m = METRICS[k];
            const val = valueFor(villa, k, range);
            const delta = ((val - avgs[k]) / avgs[k]) * 100;
            const deltaColor = delta < -8 ? "#A9D651" : delta > 12 ? "#E87255" : "#94A795";
            const active = k === metric;
            return (
              <div
                key={k}
                className="panel-flat p-3 transition-colors duration-300"
                style={active ? { borderColor: `${m.color}55`, background: `${m.color}0d` } : undefined}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-md"
                      style={{ color: m.color, background: `${m.color}1c` }}
                    >
                      <Icon name={m.icon} size={13} />
                    </span>
                    <span className="text-[12px] font-semibold text-mut">{m.label}</span>
                  </div>
                  <span className="font-mono text-[10px] tabular" style={{ color: deltaColor }}>
                    {delta >= 0 ? "+" : ""}
                    {fmt(delta, 0)}% vs media
                  </span>
                </div>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className="font-mono text-[22px] font-semibold leading-none tabular">
                    {fmt(val, m.decimals)}
                    <span className="ml-1 text-[11px] font-normal text-faint">{m.unit}</span>
                  </p>
                  <Sparkline values={seriesFor(villa, k, range)} color={m.color} />
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-bg0/80">
                  <div
                    className="meter h-full rounded-full"
                    style={{ width: `${Math.min(100, (val / maxs[k]) * 100)}%`, background: m.color }}
                  />
                </div>
              </div>
            );
          })}
          <p className="text-right font-mono text-[9.5px] text-faint">tendencia · {RANGES[range].sparkLabel}</p>
        </div>

        {/* destino del depósito */}
        <div className="mt-auto border-t border-line/60 px-5 pb-5 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
            Depósito de basura · destino
          </p>
          <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full">
            <div className="bar-grow h-full bg-bio" style={{ width: `${villa.organicPct * 100}%` }} />
            <div className="bar-grow h-full bg-aqua" style={{ width: `${villa.recyclePct * 100}%`, animationDelay: "0.1s" }} />
            <div className="bar-grow h-full bg-faint/50" style={{ width: `${(1 - villa.organicPct - villa.recyclePct) * 100}%`, animationDelay: "0.2s" }} />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-mut">
              <i className="h-2 w-2 rounded-sm bg-bio" /> Orgánico {fmt(waste.organic, 1)} kg
            </span>
            <span className="flex items-center gap-1.5 text-mut">
              <i className="h-2 w-2 rounded-sm bg-aqua" /> Reciclable {fmt(waste.recycle, 1)} kg
            </span>
            <span className="flex items-center gap-1.5 text-mut">
              <i className="h-2 w-2 rounded-sm bg-faint/60" /> Rechazo {fmt(waste.reject, 1)} kg
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { icon: "flame" as const, label: "Biogás", val: `${fmt(waste.biogasKwh, 1)} kWh`, color: "#F0B545" },
              { icon: "sprout" as const, label: "Compost", val: `${fmt(waste.compostKg, 1)} kg`, color: "#A9D651" },
              { icon: "euro" as const, label: "Ingreso", val: `${fmt(waste.income, 2)} €`, color: "#58C6E4" },
            ].map((c) => (
              <div key={c.label} className="panel-flat px-2.5 py-2 text-center transition-transform duration-200 hover:-translate-y-0.5">
                <span className="inline-flex" style={{ color: c.color }}>
                  <Icon name={c.icon} size={13} />
                </span>
                <p className="mt-1 font-mono text-[11px] font-semibold tabular" style={{ color: c.color }}>{c.val}</p>
                <p className="text-[9.5px] uppercase tracking-wider text-faint">{c.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10.5px] leading-relaxed text-faint">
            Lo que genera este depósito se detalla en el panel de valorización, junto al resto de villas.
          </p>
        </div>
      </div>
    </aside>
  );
}
