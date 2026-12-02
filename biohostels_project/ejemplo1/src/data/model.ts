export type BaseMetric = "energia" | "agua" | "basura";
export type MetricKey = BaseMetric | "generacion";
export type Period = "hoy" | "7d" | "30d";

export interface Drift {
  energia: number;
  agua: number;
  basura: number;
}
export type DriftMap = Record<string, Drift>;

export interface Villa {
  id: string;
  name: string;
  sector: string;
  area: number; // m²
  guests: number;
  capacity: number;
  tags: string[];
  plot: { x: number; y: number; w: number; h: number; r: number };
  base: Record<BaseMetric, number>;
  organico: number; // fracción de basura orgánica
  reciclable: number; // fracción reciclable
  hist: Record<BaseMetric, number[]>; // 30 días
}

/* ---------- RNG determinista ---------- */
function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface VillaDef {
  id: string;
  name: string;
  sector: string;
  area: number;
  guests: number;
  capacity: number;
  tags: string[];
  plot: Villa["plot"];
  base: Record<BaseMetric, number>;
  organico: number;
  reciclable: number;
}

const DEFS: VillaDef[] = [
  {
    id: "V-01", name: "Arrayán", sector: "Mirador", area: 1240, guests: 4, capacity: 6,
    tags: ["Paneles solares", "Huerto"],
    plot: { x: 268, y: 58, w: 168, h: 106, r: -1.5 },
    base: { energia: 48, agua: 1.6, basura: 26 }, organico: 0.52, reciclable: 0.31,
  },
  {
    id: "V-02", name: "Boldo", sector: "Mirador", area: 1480, guests: 6, capacity: 8,
    tags: ["Casa club", "Riego smart"],
    plot: { x: 470, y: 46, w: 186, h: 118, r: 1 },
    base: { energia: 74, agua: 2.4, basura: 38 }, organico: 0.44, reciclable: 0.28,
  },
  {
    id: "V-03", name: "Quillay", sector: "Bosque Alto", area: 1105, guests: 2, capacity: 4,
    tags: ["Eco-lodge"],
    plot: { x: 692, y: 64, w: 168, h: 108, r: 2 },
    base: { energia: 39, agua: 1.2, basura: 19 }, organico: 0.55, reciclable: 0.33,
  },
  {
    id: "V-04", name: "Litre", sector: "Ladera", area: 1690, guests: 7, capacity: 8,
    tags: ["Piscina", "Jacuzzi"],
    plot: { x: 240, y: 214, w: 196, h: 124, r: 1.2 },
    base: { energia: 88, agua: 3.4, basura: 44 }, organico: 0.41, reciclable: 0.24,
  },
  {
    id: "V-05", name: "Peumo", sector: "Ladera", area: 1310, guests: 5, capacity: 6,
    tags: ["Huerto", "Compostera"],
    plot: { x: 478, y: 214, w: 186, h: 128, r: -1 },
    base: { energia: 57, agua: 1.9, basura: 31 }, organico: 0.58, reciclable: 0.3,
  },
  {
    id: "V-06", name: "Maitén", sector: "Quebrada", area: 1150, guests: 3, capacity: 4,
    tags: ["Termas privadas"],
    plot: { x: 704, y: 222, w: 172, h: 118, r: -2 },
    base: { energia: 66, agua: 2.8, basura: 28 }, organico: 0.47, reciclable: 0.26,
  },
  {
    id: "V-07", name: "Olivillo", sector: "Ribera", area: 1820, guests: 8, capacity: 10,
    tags: ["Eventos", "Piscina"],
    plot: { x: 280, y: 404, w: 204, h: 132, r: 1.6 },
    base: { energia: 95, agua: 3.1, basura: 55 }, organico: 0.43, reciclable: 0.22,
  },
  {
    id: "V-08", name: "Tepa", sector: "Ribera", area: 1540, guests: 6, capacity: 8,
    tags: ["Spa", "Riego smart"],
    plot: { x: 528, y: 414, w: 196, h: 124, r: -1.2 },
    base: { energia: 71, agua: 2.6, basura: 47 }, organico: 0.49, reciclable: 0.29,
  },
];

export const VILLAS: Villa[] = DEFS.map((d, i) => {
  const rand = mulberry32(1337 + i * 97);
  const hist: Record<BaseMetric, number[]> = { energia: [], agua: [], basura: [] };
  for (let day = 0; day < 30; day++) {
    const wave = 1 + 0.14 * Math.sin((day / 7) * Math.PI * 2 + i * 0.9);
    const weekend = day % 7 >= 5 ? 1.12 : 1;
    (Object.keys(hist) as BaseMetric[]).forEach((m) => {
      const noise = 0.8 + rand() * 0.4;
      const v = d.base[m] * wave * weekend * noise;
      hist[m].push(m === "energia" ? Math.round(v * 10) / 10 : Math.round(v * 100) / 100);
    });
  }
  return { ...d, hist };
});

/* ---------- agregación ---------- */
export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const avg = (a: number[]) => (a.length ? sum(a) / a.length : 0);

export function rawValue(v: Villa, m: BaseMetric, period: Period, drift?: Drift): number {
  const arr = v.hist[m];
  if (period === "hoy") return arr[29] * (drift ? drift[m] : 1);
  if (period === "7d") return sum(arr.slice(23));
  return sum(arr);
}

export interface GenResult {
  biogas: number; // kWh
  compost: number; // kg
  reciclado: number; // kg
  rechazo: number; // kg
  organicoKg: number;
  reciclableKg: number;
}

export function genFromWaste(v: Villa, basuraKg: number): GenResult {
  const org = basuraKg * v.organico;
  const rec = basuraKg * v.reciclable;
  const otros = basuraKg - org - rec;
  return {
    biogas: org * 0.62,
    compost: org * 0.3,
    reciclado: rec * 0.86,
    rechazo: otros + org * 0.08,
    organicoKg: org,
    reciclableKg: rec,
  };
}

export function metricValue(v: Villa, m: MetricKey, period: Period, drift?: Drift): number {
  if (m === "generacion") return genFromWaste(v, rawValue(v, "basura", period, drift)).biogas;
  return rawValue(v, m, period, drift);
}

export const capacityOf = (v: Villa, m: BaseMetric) =>
  m === "energia" ? v.base.energia * 1.45 : m === "agua" ? v.base.agua * 1.5 : v.base.basura * 1.5;

/** Variación frente al periodo anterior (fracción, p.ej. 0.18 = +18 %) */
export function deltaVsPrev(v: Villa, m: BaseMetric, period: Period, drift?: Drift): number | null {
  const arr = v.hist[m];
  if (period === "hoy") {
    const prev = avg(arr.slice(22, 29));
    if (!prev) return null;
    return (arr[29] * (drift ? drift[m] : 1)) / prev - 1;
  }
  if (period === "7d") {
    const prev = sum(arr.slice(16, 23));
    if (!prev) return null;
    return sum(arr.slice(23)) / prev - 1;
  }
  return null;
}

/* ---------- metadatos ---------- */
export const METRIC_META: Record<MetricKey, { label: string; short: string; unit: string; color: string }> = {
  energia: { label: "Energía", short: "Energía", unit: "kWh", color: "#f2b23e" },
  agua: { label: "Agua", short: "Agua", unit: "m³", color: "#4fc8dd" },
  basura: { label: "Basura", short: "Basura", unit: "kg", color: "#e0785a" },
  generacion: { label: "Generación biogás", short: "Generación", unit: "kWh", color: "#a5cf62" },
};

export const PERIOD_META: Record<Period, { label: string; days: number }> = {
  hoy: { label: "Hoy", days: 1 },
  "7d": { label: "7 días", days: 7 },
  "30d": { label: "30 días", days: 30 },
};

const nf1 = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf0 = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 });

export function fmt(n: number, forceDecimals = false): string {
  if (forceDecimals || (Math.abs(n) < 100 && n % 1 !== 0)) return nf1.format(n);
  return nf0.format(Math.round(n));
}
export const fmtInt = (n: number) => nf0.format(Math.round(n));
