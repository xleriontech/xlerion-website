import { useEffect, useMemo, useState } from "react";
import {
  METRIC_META,
  PERIOD_META,
  VILLAS,
  deltaVsPrev,
  fmt,
  genFromWaste,
  metricValue,
  rawValue,
  type DriftMap,
  type MetricKey,
  type Period,
} from "./data/model";
import TerrainMap from "./components/TerrainMap";
import VillaPanel from "./components/VillaPanel";
import WastePlantPanel from "./components/WastePlantPanel";
import { Icon, LiveClock, Reveal, Ticker, TopoBackdrop, type TickerItem } from "./components/ui";
import { cn } from "./utils/cn";

const COMMON_AREA_KWH_DAY = 320;

const METRIC_ICONS: Record<MetricKey, string> = {
  energia: "bolt",
  agua: "drop",
  basura: "trash",
  generacion: "flame",
};

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
      <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#16211a" stroke="#3a5140" strokeWidth="1.5" />
      <path d="M7 26 C 13 20, 17 30, 22 24 S 31 16, 34 20" fill="none" stroke="#8fbf6a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 31 C 14 26, 19 34, 25 29 S 32 24, 34 26" fill="none" stroke="#4a6b50" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 8 L 26 14 H 14 Z" fill="#f2b23e" />
      <rect x="18.5" y="14" width="3" height="4" fill="#f2b23e" />
    </svg>
  );
}

export default function App() {
  const [selected, setSelected] = useState("V-04");
  const [metric, setMetric] = useState<MetricKey>("energia");
  const [period, setPeriod] = useState<Period>("hoy");
  const [drift, setDrift] = useState<DriftMap>(() =>
    Object.fromEntries(VILLAS.map((v) => [v.id, { energia: 1, agua: 1, basura: 1 }])),
  );

  /* simulación en vivo: deriva suave de los consumos de hoy */
  useEffect(() => {
    const t = setInterval(() => {
      setDrift((prev) => {
        const next: DriftMap = {};
        for (const v of VILLAS) {
          const d = prev[v.id];
          const walk = (x: number) => Math.min(1.16, Math.max(0.88, x + (Math.random() - 0.5) * 0.045));
          next[v.id] = { energia: walk(d.energia), agua: walk(d.agua), basura: walk(d.basura) };
        }
        return next;
      });
    }, 2600);
    return () => clearInterval(t);
  }, []);

  const values = useMemo(() => {
    const out: Record<string, number> = {};
    for (const v of VILLAS) out[v.id] = metricValue(v, metric, period, drift[v.id]);
    return out;
  }, [metric, period, drift]);

  const { vmin, vmax } = useMemo(() => {
    const vals = Object.values(values);
    return { vmin: Math.min(...vals), vmax: Math.max(...vals) };
  }, [values]);

  const totals = useMemo(() => {
    let energia = 0,
      agua = 0,
      basura = 0,
      biogas = 0;
    for (const v of VILLAS) {
      energia += rawValue(v, "energia", period, drift[v.id]);
      agua += rawValue(v, "agua", period, drift[v.id]);
      const b = rawValue(v, "basura", period, drift[v.id]);
      basura += b;
      biogas += genFromWaste(v, b).biogas;
    }
    return { energia, agua, basura, biogas };
  }, [period, drift]);

  const alerts = useMemo<TickerItem[]>(() => {
    const items: TickerItem[] = [];
    for (const v of VILLAS) {
      const dw = deltaVsPrev(v, "agua", "hoy", drift[v.id]);
      if (dw !== null && dw > 0.12) items.push({ tone: "warn", text: `${v.id} ${v.name}: agua +${Math.round(dw * 100)} % sobre su media semanal` });
      const de = deltaVsPrev(v, "energia", "hoy", drift[v.id]);
      if (de !== null && de > 0.15) items.push({ tone: "warn", text: `${v.id} ${v.name}: energía +${Math.round(de * 100)} % frente a ayer` });
    }
    const basuraHoy = VILLAS.map((v) => ({ v, b: rawValue(v, "basura", "hoy", drift[v.id]) })).sort((a, b) => b.b - a.b);
    const totalB = basuraHoy.reduce((s, x) => s + x.b, 0);
    items.push({ tone: "info", text: `${basuraHoy[0].v.id} ${basuraHoy[0].v.name} concentra el ${Math.round((basuraHoy[0].b / totalB) * 100)} % de la basura depositada hoy` });
    const biogasHoy = basuraHoy.reduce((s, x) => s + genFromWaste(x.v, x.b).biogas, 0);
    items.push({ tone: "ok", text: `Planta operando: el biogás de hoy cubre el ${Math.round((biogasHoy / COMMON_AREA_KWH_DAY) * 100)} % de las áreas comunes` });
    items.push({ tone: "info", text: "Recolección Sector Ribera · 17:30 · camión 2 en ruta" });
    items.push({ tone: "ok", text: "Parque solar aportando 61 kW a la red interna del fundo" });
    items.push({ tone: "info", text: "Riego smart de Villa Peumo finalizado · 420 L recuperados" });
    return items;
  }, [drift]);

  const color = METRIC_META[metric].color;
  const villa = VILLAS.find((v) => v.id === selected)!;

  return (
    <div className="min-h-screen font-body text-cream-100">
      <TopoBackdrop />

      {/* ---------- cabecera ---------- */}
      <header className="sticky top-0 z-30 border-b border-bark-600/60 bg-bark-950/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1560px] items-center gap-4 px-4 py-3 sm:px-6">
          <BrandMark />
          <div className="min-w-0">
            <h1 className="font-display text-xl font-black leading-none tracking-tight text-cream-100 sm:text-2xl">
              TERRAVISTA
              <span className="ml-2 hidden align-middle font-body text-[10.5px] font-bold uppercase tracking-[0.22em] text-fern-400 md:inline">
                Visor de terrenos
              </span>
            </h1>
            <p className="mt-0.5 truncate text-[11.5px] text-cream-500">Hacienda &amp; Villas · gestión viva de energía, agua y residuos</p>
          </div>
          <div className="ml-auto flex items-center gap-3 sm:gap-5">
            <span className="hidden items-center gap-1.5 rounded-full border border-lime-gen/40 bg-lime-gen/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-gen sm:flex">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-lime-gen" />
              En vivo
            </span>
            <div className="flex rounded-md border border-bark-600 bg-bark-800 p-0.5" role="tablist" aria-label="Periodo">
              {(Object.keys(PERIOD_META) as Period[]).map((p) => (
                <button
                  key={p}
                  role="tab"
                  aria-selected={period === p}
                  onClick={() => setPeriod(p)}
                  className={cn(
                    "chip-btn rounded-[5px] px-2.5 py-1 text-[11.5px] font-bold sm:px-3",
                    period === p ? "bg-bark-500 text-cream-100 shadow-sm" : "text-cream-500 hover:text-cream-300",
                  )}
                >
                  {PERIOD_META[p].label}
                </button>
              ))}
            </div>
            <LiveClock />
          </div>
        </div>
      </header>

      <Ticker items={alerts} />

      {/* ---------- contenido ---------- */}
      <main className="mx-auto grid max-w-[1560px] gap-5 px-4 py-5 sm:px-6 xl:grid-cols-[minmax(0,1fr)_430px]">
        {/* tarjeta del mapa */}
        <section className="card-surface anim-fade-up rounded-xl p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-cream-100 sm:text-xl">Plano de parcelas del fundo</h2>
              <p className="text-[11.5px] text-cream-500">
                Haz clic o usa el teclado sobre una parcela para inspeccionarla · el color codifica{" "}
                <span className="font-semibold" style={{ color }}>
                  {METRIC_META[metric].label.toLowerCase()}
                </span>{" "}
                · {PERIOD_META[period].label.toLowerCase()}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Métrica del mapa">
              {(Object.keys(METRIC_META) as MetricKey[]).map((m) => {
                const meta = METRIC_META[m];
                const active = metric === m;
                return (
                  <button
                    key={m}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMetric(m)}
                    className="chip-btn flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wide"
                    style={
                      active
                        ? { background: `${meta.color}1f`, borderColor: `${meta.color}99`, color: meta.color }
                        : { borderColor: "#2a3d2f", color: "#93a898" }
                    }
                  >
                    <Icon name={METRIC_ICONS[m]} className="h-3.5 w-3.5" />
                    {meta.short}
                  </button>
                );
              })}
            </div>
          </div>

          <TerrainMap values={values} metric={metric} selected={selected} onSelect={setSelected} drift={drift} />

          {/* pie del mapa: leyenda + totales */}
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-bark-600/50 pt-3.5">
            <div className="min-w-[190px]">
              <div className="mb-1 flex justify-between font-mono text-[10px] text-cream-700">
                <span>{fmt(vmin, metric === "agua")}</span>
                <span className="font-semibold uppercase tracking-wider" style={{ color }}>
                  {METRIC_META[metric].short} · {METRIC_META[metric].unit}
                </span>
                <span>{fmt(vmax, metric === "agua")}</span>
              </div>
              <div className="h-1.5 rounded-full" style={{ background: `linear-gradient(90deg, ${color}18, ${color})` }} />
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              {(
                [
                  ["Energía", totals.energia, "kWh", "#f2b23e"],
                  ["Agua", totals.agua, "m³", "#4fc8dd"],
                  ["Basura", totals.basura, "kg", "#e0785a"],
                  ["Biogás", totals.biogas, "kWh", "#a5cf62"],
                ] as const
              ).map(([label, val, unit, c]) => (
                <div key={label} className="flex items-center gap-1.5 text-[11.5px]">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
                  <span className="text-cream-500">Σ {label.toLowerCase()}</span>
                  <span className="font-mono font-semibold text-cream-100 tabular-nums">
                    {fmt(val, label === "Agua")} <span className="font-normal text-cream-700">{unit}</span>
                  </span>
                </div>
              ))}
            </div>
            <span className="ml-auto hidden items-center gap-1.5 text-[10.5px] text-cream-700 lg:flex">
              <Icon name="leaf" className="h-3 w-3 text-lime-gen" />
              Rutas de recolección animadas hacia la planta
            </span>
          </div>
        </section>

        {/* columna lateral */}
        <aside className="space-y-5">
          <div key={`${selected}-${period}`} className="anim-fade-up">
            <VillaPanel villa={villa} period={period} drift={drift[selected]} />
          </div>
          <Reveal delay={120}>
            <WastePlantPanel villas={VILLAS} period={period} drift={drift} selected={selected} onSelect={setSelected} />
          </Reveal>
        </aside>
      </main>

      <footer className="border-t border-bark-600/50 py-4">
        <div className="mx-auto flex max-w-[1560px] flex-wrap items-center justify-between gap-2 px-4 text-[10.5px] text-cream-700 sm:px-6">
          <span className="flex items-center gap-1.5">
            <span className="live-dot h-1 w-1 rounded-full bg-lime-gen" />
            Telemetría simulada con fines de demostración · sensores de parcela, medidores de agua y balanzas de depósito
          </span>
          <span className="font-mono">Terravista Estate OS · v2.4.1</span>
        </div>
      </footer>
    </div>
  );
}
