import { useEffect, useMemo, useState } from "react";
import MapView from "./components/MapView";
import VillaDetail from "./components/VillaDetail";
import WastePanel from "./components/WastePanel";
import { Icon, useReveal, type IconName } from "./components/ui";
import {
  METRICS,
  RANGES,
  VILLAS,
  fmt,
  valueFor,
  type MetricKey,
  type RangeKey,
} from "./data/villas";

/* ------------------------- fondo ambiental topo ------------------------- */

function TopoBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 600px at 18% -10%, rgba(35,58,40,0.5), transparent 60%), radial-gradient(900px 500px at 100% 20%, rgba(24,44,54,0.45), transparent 55%), radial-gradient(1200px 700px at 50% 120%, rgba(28,46,32,0.4), transparent 60%)",
        }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-[0.16]" preserveAspectRatio="none" viewBox="0 0 1440 900">
        <g fill="none" stroke="#2C4232" strokeWidth="1">
          <path d="M-40 140 C 240 60, 480 220, 760 130 S 1240 60, 1500 150" />
          <path d="M-40 240 C 260 150, 520 320, 800 220 S 1260 150, 1500 250" />
          <path d="M-40 340 C 280 250, 560 420, 840 310 S 1280 240, 1500 350" />
          <path d="M-40 470 C 300 380, 600 540, 880 430 S 1300 360, 1500 470" />
          <path d="M-40 600 C 320 510, 640 670, 920 560 S 1320 490, 1500 600" />
          <path d="M-40 730 C 340 640, 680 800, 960 690 S 1340 620, 1500 730" />
          <path d="M-40 860 C 360 770, 720 930, 1000 820 S 1360 750, 1500 860" />
        </g>
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 10%, transparent 55%, rgba(5,9,6,0.75))" }} />
    </div>
  );
}

/* --------------------------------- reloj -------------------------------- */

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/* ---------------------------------- app --------------------------------- */

export default function App() {
  const [metric, setMetric] = useState<MetricKey>("energia");
  const [range, setRange] = useState<RangeKey>("hoy");
  const [selectedId, setSelectedId] = useState("v03");
  const revealRef = useReveal<HTMLDivElement>();
  const now = useClock();

  const selected = VILLAS.find((v) => v.id === selectedId) ?? VILLAS[0];

  const { values, max, avg, avgs, maxs } = useMemo(() => {
    const values: Record<string, number> = {};
    let sum = 0;
    let mx = 0;
    VILLAS.forEach((v) => {
      const val = valueFor(v, metric, range);
      values[v.id] = val;
      sum += val;
      mx = Math.max(mx, val);
    });
    const avgs = {} as Record<MetricKey, number>;
    const maxs = {} as Record<MetricKey, number>;
    (Object.keys(METRICS) as MetricKey[]).forEach((k) => {
      let s = 0;
      let m = 0;
      VILLAS.forEach((v) => {
        const val = valueFor(v, k, range);
        s += val;
        m = Math.max(m, val);
      });
      avgs[k] = s / VILLAS.length;
      maxs[k] = m;
    });
    return { values, max: mx, avg: sum / VILLAS.length, avgs, maxs };
  }, [metric, range]);

  const step = (delta: number) => {
    const idx = VILLAS.findIndex((v) => v.id === selectedId);
    const next = (idx + delta + VILLAS.length) % VILLAS.length;
    setSelectedId(VILLAS[next].id);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const hour = now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const date = now.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });

  const metricTabs: Array<{ key: MetricKey; icon: IconName }> = [
    { key: "energia", icon: "bolt" },
    { key: "agua", icon: "drop" },
    { key: "residuos", icon: "bin" },
  ];

  return (
    <div className="min-h-screen font-body text-ink">
      <TopoBackdrop />

      {/* cabecera */}
      <header className="sticky top-0 z-30 border-b border-line/70 bg-bg0/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-bio/40 bg-bio/10 text-bio">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M3 17c3-6 6-9 9-9s6 3 9 9" opacity="0.45" />
                <path d="M5 20c2.5-5 5-7.5 7-7.5S16.5 15 19 20" />
                <path d="M12 3v6M12 6.5 9.5 4M12 6.5 14.5 4" />
              </svg>
            </div>
            <div>
              <p className="font-display text-[17px] font-bold leading-none tracking-[0.08em]">
                TERRAVISTA
              </p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.24em] text-faint">
                Comunidad Las Lomas · Visor de terrenos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-line bg-panel px-3 py-1.5 font-mono text-[11px] text-mut md:flex">
              <Icon name="pin" size={12} className="text-bio" />
              12 villas · 6,8 ha
            </div>
            <div className="hidden rounded-lg border border-line bg-panel px-3 py-1.5 font-mono text-[11px] text-mut lg:block">
              {date}
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-line bg-panel px-3 py-1.5">
              <span className="live-dot h-2 w-2 rounded-full bg-bio" />
              <span className="font-mono text-[13px] font-medium tabular">{hour}</span>
              <span className="hidden font-mono text-[9px] uppercase tracking-widest text-bio sm:inline">en vivo</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 pb-14 lg:px-8">
        {/* barra de control */}
        <div ref={revealRef} className="mb-5 mt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-[28px]">
              Terrenos de villas <span className="text-mut">/ monitor de recursos</span>
            </h1>
            <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-mut">
              Explora la planta del complejo, inspecciona el consumo de cada parcela y consulta cuánto
              genera la planta a partir de los depósitos de basura de cada villa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* capas de métrica */}
            <div className="flex items-center gap-1 rounded-lg border border-line bg-panel p-1">
              {metricTabs.map((t) => {
                const m = METRICS[t.key];
                const active = metric === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setMetric(t.key)}
                    className="flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11.5px] transition-all duration-200"
                    style={
                      active
                        ? { background: `${m.color}1f`, color: m.color, boxShadow: `inset 0 0 0 1px ${m.color}55` }
                        : { color: "#5F7361" }
                    }
                  >
                    <Icon name={t.icon} size={13} />
                    {m.short}
                  </button>
                );
              })}
            </div>
            {/* rango temporal */}
            <div className="flex items-center gap-1 rounded-lg border border-line bg-panel p-1">
              {(Object.keys(RANGES) as RangeKey[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`rounded-md px-3 py-1.5 font-mono text-[11.5px] transition-all duration-200 ${
                    range === r ? "bg-raise text-ink shadow-sm" : "text-faint hover:text-mut"
                  }`}
                >
                  {RANGES[r].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* plano + detalle */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_368px]">
          <MapView
            metric={metric}
            range={range}
            values={values}
            max={max}
            avg={avg}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <VillaDetail
            villa={selected}
            range={range}
            metric={metric}
            avgs={avgs}
            maxs={maxs}
            onStep={step}
          />
        </div>

        {/* panel de valorización */}
        <WastePanel range={range} selectedId={selectedId} onSelect={setSelectedId} />

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-5 font-mono text-[10px] text-faint">
          <span>TERRAVISTA · central operativa de la comunidad — datos simulados con fines de demostración</span>
          <span>
            navegación: ← → cambian de villa · biogás {fmt(0.62, 2)} kWh/kg org.
          </span>
        </footer>
      </main>
    </div>
  );
}
