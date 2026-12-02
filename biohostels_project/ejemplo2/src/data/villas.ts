export type MetricKey = "energia" | "agua" | "residuos";
export type RangeKey = "hoy" | "7d" | "30d";

export interface Villa {
  id: string;
  code: string;
  name: string;
  type: string;
  area: number; // m² de parcela
  beds: number;
  occupancy: number; // % ocupación
  // consumos medios diarios
  energia: number; // kWh / día
  agua: number; // m³ / día
  residuos: number; // kg / día
  organicPct: number; // fracción orgánica del depósito
  recyclePct: number; // fracción reciclable del depósito
  // geometría del plano (SVG)
  plot: string;
  bld: string;
  label: [number, number];
}

export const VILLAS: Villa[] = [
  {
    id: "v01", code: "V-01", name: "Ceiba", type: "Familiar", area: 620, beds: 4, occupancy: 92,
    energia: 46.2, agua: 1.9, residuos: 15.2, organicPct: 0.48, recyclePct: 0.3,
    plot: "58,62 216,52 224,172 64,182", bld: "100,88 164,84 168,132 104,136", label: [70, 162],
  },
  {
    id: "v02", code: "V-02", name: "Roble", type: "Retiro", area: 480, beds: 2, occupancy: 64,
    energia: 23.8, agua: 0.9, residuos: 8.4, organicPct: 0.44, recyclePct: 0.28,
    plot: "256,50 414,58 406,176 262,168", bld: "296,84 356,88 352,134 292,130", label: [268, 150],
  },
  {
    id: "v03", code: "V-03", name: "Sauce", type: "Familiar", area: 700, beds: 4, occupancy: 100,
    energia: 52.4, agua: 2.2, residuos: 17.6, organicPct: 0.5, recyclePct: 0.26,
    plot: "452,54 612,46 620,168 448,174", bld: "492,82 558,78 562,126 496,130", label: [464, 156],
  },
  {
    id: "v04", code: "V-04", name: "Palma", type: "Panorámica", area: 540, beds: 3, occupancy: 78,
    energia: 34.1, agua: 1.3, residuos: 11.8, organicPct: 0.45, recyclePct: 0.33,
    plot: "656,50 802,58 796,172 650,164", bld: "690,80 752,84 748,128 686,124", label: [668, 148],
  },
  {
    id: "v05", code: "V-05", name: "Encina", type: "Retiro", area: 460, beds: 2, occupancy: 45,
    energia: 18.6, agua: 0.7, residuos: 6.9, organicPct: 0.42, recyclePct: 0.36,
    plot: "836,62 964,70 958,192 830,184", bld: "862,92 922,96 918,144 858,140", label: [848, 168],
  },
  {
    id: "v06", code: "V-06", name: "Laurel", type: "Panorámica", area: 590, beds: 3, occupancy: 88,
    energia: 38.3, agua: 1.5, residuos: 13.1, organicPct: 0.47, recyclePct: 0.29,
    plot: "840,218 962,224 956,342 834,334", bld: "866,246 924,250 920,296 862,292", label: [852, 318],
  },
  {
    id: "v07", code: "V-07", name: "Fresno", type: "Del Lago", area: 510, beds: 3, occupancy: 71,
    energia: 30.9, agua: 1.2, residuos: 10.6, organicPct: 0.52, recyclePct: 0.24,
    plot: "452,214 566,206 572,322 448,328", bld: "478,240 536,236 540,282 482,286", label: [464, 308],
  },
  {
    id: "v08", code: "V-08", name: "Acacia", type: "Familiar", area: 660, beds: 4, occupancy: 96,
    energia: 49.3, agua: 2.0, residuos: 16.4, organicPct: 0.49, recyclePct: 0.31,
    plot: "254,218 408,224 402,332 258,338", bld: "292,246 354,250 350,296 288,292", label: [268, 320],
  },
  {
    id: "v09", code: "V-09", name: "Magnolia", type: "Retiro", area: 430, beds: 2, occupancy: 58,
    energia: 21.4, agua: 0.8, residuos: 7.5, organicPct: 0.41, recyclePct: 0.38,
    plot: "56,214 212,208 218,326 62,332", bld: "92,240 154,236 158,282 96,286", label: [70, 314],
  },
  {
    id: "v10", code: "V-10", name: "Olivo", type: "Familiar", area: 610, beds: 4, occupancy: 84,
    energia: 43.0, agua: 1.7, residuos: 14.3, organicPct: 0.46, recyclePct: 0.27,
    plot: "62,432 226,424 234,550 68,556", bld: "100,458 166,454 170,502 104,506", label: [76, 536],
  },
  {
    id: "v11", code: "V-11", name: "Algarrobo", type: "Panorámica", area: 570, beds: 3, occupancy: 69,
    energia: 33.2, agua: 1.3, residuos: 11.2, organicPct: 0.44, recyclePct: 0.34,
    plot: "264,428 422,420 416,552 258,546", bld: "300,452 362,448 358,494 296,498", label: [276, 528],
  },
  {
    id: "v12", code: "V-12", name: "Jacarandá", type: "Del Lago", area: 520, beds: 3, occupancy: 90,
    energia: 40.8, agua: 1.6, residuos: 13.8, organicPct: 0.51, recyclePct: 0.25,
    plot: "458,424 616,430 622,554 464,550", bld: "498,452 560,456 556,502 494,498", label: [472, 532],
  },
];

/* ------------------------------ metadatos ------------------------------ */

export const METRICS: Record<
  MetricKey,
  { label: string; unit: string; short: string; color: string; decimals: number; icon: "bolt" | "drop" | "bin" }
> = {
  energia: { label: "Energía", unit: "kWh", short: "Energía", color: "#F0B545", decimals: 1, icon: "bolt" },
  agua: { label: "Agua", unit: "m³", short: "Agua", color: "#58C6E4", decimals: 2, icon: "drop" },
  residuos: { label: "Residuos", unit: "kg", short: "Residuos", color: "#A9D651", decimals: 1, icon: "bin" },
};

export const RANGES: Record<
  RangeKey,
  { days: number; label: string; sparkLabel: string; scope: string }
> = {
  hoy: { days: 1, label: "Hoy", sparkLabel: "últimos 7 días", scope: "hoy" },
  "7d": { days: 7, label: "7 días", sparkLabel: "últimas 7 semanas", scope: "esta semana" },
  "30d": { days: 30, label: "30 días", sparkLabel: "últimos 7 meses", scope: "este mes" },
};

/* --------------------- factores de valorización ------------------------ */

export const FACTORS = {
  biogasKwhPerKg: 0.62, // kWh de biogás por kg de orgánico (digestión anaerobia)
  compostYield: 0.35, // kg de compost por kg de orgánico
  co2OrganicKg: 0.45, // kg CO₂e evitado por kg orgánico desviado de vertedero
  co2RecycleKg: 1.15, // kg CO₂e evitado por kg reciclado
  eurPerKwh: 0.16, // valorización energética
  eurPerKgRecycle: 0.31, // precio medio de material recuperado
  eurPerKgCompost: 0.09, // venta de compost
  householdKwhDay: 9, // consumo medio diario de un hogar (equivalencia)
};

/* ------------------------- utilidades numéricas ------------------------ */

const nfCache = new Map<number, Intl.NumberFormat>();
export function fmt(n: number, decimals = 0): string {
  let nf = nfCache.get(decimals);
  if (!nf) {
    nf = new Intl.NumberFormat("es-ES", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    nfCache.set(decimals, nf);
  }
  return nf.format(n);
}

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function jitter(key: string): number {
  return mulberry32(hashStr(key))() * 2 - 1; // -1 .. 1
}

/* ----------------------------- consultas ------------------------------- */

export function valueFor(villa: Villa, metric: MetricKey, range: RangeKey): number {
  const base = villa[metric];
  const days = RANGES[range].days;
  const noise = range === "hoy" ? 0 : 1 + jitter(`${villa.id}:${metric}:${range}`) * 0.07;
  return base * days * noise;
}

export function seriesFor(villa: Villa, metric: MetricKey, range: RangeKey): number[] {
  const perPoint = RANGES[range].days * villa[metric];
  const rnd = mulberry32(hashStr(`${villa.id}:${metric}:${range}:series`));
  const pts: number[] = [];
  let drift = 0;
  for (let i = 0; i < 7; i++) {
    drift = drift * 0.55 + (rnd() * 2 - 1) * 0.16;
    pts.push(Math.max(0.15, perPoint * (1 + drift)));
  }
  return pts;
}

export interface WasteBreakdown {
  total: number;
  organic: number;
  recycle: number;
  reject: number;
  biogasKwh: number;
  compostKg: number;
  co2Kg: number;
  income: number;
}

export function deriveWaste(villa: Villa, range: RangeKey): WasteBreakdown {
  const total = valueFor(villa, "residuos", range);
  const organic = total * villa.organicPct;
  const recycle = total * villa.recyclePct;
  const reject = total - organic - recycle;
  const biogasKwh = organic * FACTORS.biogasKwhPerKg;
  const compostKg = organic * FACTORS.compostYield;
  const co2Kg = organic * FACTORS.co2OrganicKg + recycle * FACTORS.co2RecycleKg;
  const income =
    biogasKwh * FACTORS.eurPerKwh + recycle * FACTORS.eurPerKgRecycle + compostKg * FACTORS.eurPerKgCompost;
  return { total, organic, recycle, reject, biogasKwh, compostKg, co2Kg, income };
}

export type StatusKey = "eficiente" | "estable" | "elevado";

export const STATUS: Record<StatusKey, { label: string; color: string }> = {
  eficiente: { label: "Eficiente", color: "#A9D651" },
  estable: { label: "Estable", color: "#F0B545" },
  elevado: { label: "Elevado", color: "#E87255" },
};

export function statusFor(value: number, avg: number): StatusKey {
  const r = value / avg;
  if (r < 0.82) return "eficiente";
  if (r <= 1.18) return "estable";
  return "elevado";
}

export function hexLerp(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
