import { useEffect, useId, useRef } from "react";

/* --------------------------------- iconos -------------------------------- */

export type IconName =
  | "bolt"
  | "drop"
  | "bin"
  | "flame"
  | "sprout"
  | "leaf"
  | "euro"
  | "chevronL"
  | "chevronR"
  | "sort"
  | "pin"
  | "bed"
  | "ruler"
  | "users";

const PATHS: Record<IconName, React.ReactNode> = {
  bolt: <path d="M13 2 4.5 13.5H11L9.8 22l8.7-11.5H12L13 2Z" />,
  drop: <path d="M12 2.8c3.6 4.4 6.8 8 6.8 11.7a6.8 6.8 0 0 1-13.6 0C5.2 10.8 8.4 7.2 12 2.8Z" />,
  bin: (
    <>
      <path d="M4 6.5h16M9.5 6V4.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V6" />
      <path d="M6.2 6.8 7 20a1.6 1.6 0 0 0 1.6 1.5h6.8A1.6 1.6 0 0 0 17 20l.8-13.2" />
      <path d="M10 10.5v7M14 10.5v7" />
    </>
  ),
  flame: (
    <path d="M12 2.5c.6 3.2-.9 5-2.5 6.7C7.8 11 6 12.9 6 16a6 6 0 0 0 12 0c0-2.4-1.2-4.2-2.4-5.9-.5 1.2-1.2 2-2.3 2.5.5-2.6.2-6.6-1.3-10.1Z" />
  ),
  sprout: (
    <>
      <path d="M12 21v-8" />
      <path d="M12 13c0-3.5-2.8-6.3-6.5-6.3-.2 3.7 2.7 6.3 6.5 6.3ZM12 10.5C12 7 14.8 4.5 18.5 4.5c.2 3.7-2.7 6-6.5 6Z" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19C5 9 11 4 20 4c0 10-5 15-13 15" />
      <path d="M5 19c2.5-5 6-8.5 10.5-10.5" />
    </>
  ),
  euro: (
    <>
      <path d="M17.5 5.5A7.2 7.2 0 0 0 6.8 12a7.2 7.2 0 0 0 10.7 6.5" />
      <path d="M4.5 10h9M4.5 14h8" />
    </>
  ),
  chevronL: <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />,
  chevronR: <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  sort: <path d="M7 4v13m0 3-3.5-3.5M7 20l3.5-3.5M17 20V7m0-3 3.5 3.5M17 4l-3.5 3.5" />,
  pin: (
    <>
      <path d="M12 21.5S5 14.8 5 9.8a7 7 0 0 1 14 0c0 5-7 11.7-7 11.7Z" />
      <circle cx="12" cy="9.8" r="2.6" />
    </>
  ),
  bed: (
    <>
      <path d="M3 18v-8m0 4h18v4m0-4v-2a3 3 0 0 0-3-3h-8v5" />
      <circle cx="6.8" cy="11" r="1.6" />
    </>
  ),
  ruler: (
    <>
      <rect x="2.8" y="9" width="18.4" height="6" rx="1.2" transform="rotate(-8 12 12)" />
      <path d="m7.4 9.6.5 2.2m3.4-2.9.5 2.2m3.4-2.9.5 2.2m3.4-2.9.5 2.2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5c.7-3.2 2.9-5 5.5-5s4.8 1.8 5.5 5" />
      <path d="M15.5 5.8a3.2 3.2 0 0 1 0 5.9M17.6 14.9c1.7.7 2.7 2.3 3 4.6" />
    </>
  ),
};

export function Icon({
  name,
  size = 16,
  className,
  strokeWidth = 1.7,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

/* -------------------------------- sparkline ------------------------------- */

export function Sparkline({
  values,
  color,
  width = 118,
  height = 34,
}: {
  values: number[];
  color: string;
  width?: number;
  height?: number;
}) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = 3;
  const pts = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (width - pad * 2);
    const y = pad + (1 - (v - min) / span) * (height - pad * 2);
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${height - 1} L${pts[0][0].toFixed(1)},${height - 1} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={`sg-${gid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#sg-${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r="2.6" fill={color} />
    </svg>
  );
}

/* ------------------------------ scroll reveal ----------------------------- */

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("reveal");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("reveal-in");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
