import {useEffect, useRef, useState } from "react";
import {cn } from '../utils/cn';
import {useInView, useScrollLock } from '../lib/hooks';
import {useGame } from '../context/GameContext';

/* XLERION mark: an X whose second stroke breaks around the first — a woven,
   "accelerated" crossing. Also sampled into particles by the hero. */
export const MARK_PATHS = ["M4 6H18L60 58H46Z", "M46 6H60L40.5 30.14L33.5 21.48Z", "M23.5 33.86L30.5 42.52L18 58H4Z"];

// Xlerion fingerprint mark (LogoX_mark.svg), normalized to 64x64 viewBox for particle sampling
export const HERO_MARK_PATHS = [
  "M 33.58 1.85 c -1.49 0 -2.69 1.2 -2.69 2.69 s 0.04 0.54 0.11 0.8 l -8.79 11.24 v 21.68 l -7.86 7.86 c -0.25 -0.08 -0.52 -0.11 -0.8 -0.11 -1.49 0 -2.69 1.2 -2.69 2.69 s 1.2 2.69 2.69 2.69 2.69 -1.2 2.69 -2.69 -0.04 -0.54 -0.11 -0.8 l 8.09 -8.15 0.13 -21.41 8.44 -11.22 c 0.25 0.08 0.52 0.11 0.8 0.11 1.49 0 2.69 -1.2 2.69 -2.69 s -1.2 -2.69 -2.69 -2.69 Z",
  "M 41.14 8.23 c -1.49 0 -2.69 1.2 -2.69 2.69 s 0.04 0.54 0.11 0.8 l -8.79 11.24 v 21.68 l -7.86 7.86 c -0.25 -0.08 -0.52 -0.11 -0.8 -0.11 -1.49 0 -2.69 1.2 -2.69 2.69 s 1.2 2.69 2.69 2.69 2.69 -1.2 2.69 -2.69 -0.04 -0.54 -0.11 -0.8 l 8.09 -8.15 0.13 -21.41 8.44 -11.22 c 0.25 0.08 0.52 0.11 0.8 0.11 1.49 0 2.69 -1.2 2.69 -2.69 s -1.2 -2.69 -2.69 -2.69 Z",
  "M 48.64 14.02 c -1.49 0 -2.69 1.2 -2.69 2.69 s 0.04 0.54 0.11 0.8 l -8.79 11.24 v 21.68 l -7.86 7.86 c -0.25 -0.08 -0.52 -0.11 -0.8 -0.11 -1.49 0 -2.69 1.2 -2.69 2.69 s 1.2 2.69 2.69 2.69 2.69 -1.2 2.69 -2.69 -0.04 -0.54 -0.11 -0.8 l 8.09 -8.15 0.13 -21.41 8.44 -11.22 c 0.25 0.08 0.52 0.11 0.8 0.11 1.49 0 2.69 -1.2 2.69 -2.69 s -1.2 -2.69 -2.69 -2.69 Z",
  "M 15.54 30.92 v -9.88 c 0.92 -0.47 1.57 -1.41 1.57 -2.53 s -1.26 -2.83 -2.83 -2.83 -2.83 1.26 -2.83 2.83 0.64 2.06 1.57 2.53 v 9.88 c -0.92 0.47 -1.57 1.41 -1.57 2.53 s 1.26 2.83 2.83 2.83 2.83 -1.26 2.83 -2.83 -0.64 -2.06 -1.57 -2.53 Z",
  "M 48.14 43.34 v -8.62 c 0.92 -0.47 1.57 -1.41 1.57 -2.53 s -1.26 -2.83 -2.83 -2.83 -2.83 1.26 -2.83 2.83 0.64 2.06 1.57 2.53 v 8.62 c -0.92 0.47 -1.57 1.41 -1.57 2.53 s 1.26 2.83 2.83 2.83 2.83 -1.26 2.83 -2.83 -0.64 -2.06 -1.57 -2.53 Z",
];

export const pad = (n) => String(n).padStart(2, "0");

export function XMark({className }) {return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
      {MARK_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function Em({children, className }) {return <em className={cn("font-['Instrument_Serif',ui-serif,Georgia,serif] font-normal italic tracking-[-0.01em]", className)}>{children}</em>;
}

/** Text that rolls up to a copy of itself on group hover. */
export function RollText({children, className, hoverClass }) {return (
    <span className={cn("relative inline-flex overflow-hidden whitespace-nowrap align-top", className)}>
      <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{children}</span>
      <span aria-hidden="true" className={cn("absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0", hoverClass)}>
        {children}
      </span>
    </span>
  );
}

/* ── Icons ──────────────────────────────────────────────────── */
const stroke = (path) =>
  function StrokeIcon({ className }) {return (
      <svg viewBox="0 0 24 24" className={cn("size-4", className)} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {path}
      </svg>
    );
  };

export const Icon = {arrow: stroke(<path d="M5 12h14M13 6l6 6-6 6" />),
  arrowUpRight: stroke(<path d="M7 17 17 7M8 7h9v9" />),
  arrowUp: stroke(<path d="M12 19V5M6 11l6-6 6 6" />),
  arrowDown: stroke(<path d="M12 5v14M6 13l6 6 6-6" />),
  chevronLeft: stroke(<path d="m15 6-6 6 6 6" />),
  chevronRight: stroke(<path d="m9 6 6 6-6 6" />),
  close: stroke(<path d="M6 6l12 12M18 6 6 18" />),
  plus: stroke(<path d="M12 5v14M5 12h14" />),
  check: stroke(<path d="m5 12.5 4.5 4.5L19 7.5" />),
  download: stroke(<path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14" />),
  copy: stroke(
    <>
      <rect x="8" y="8" width="11" height="11" rx="2" />
      <path d="M5 15V6a1 1 0 0 1 1-1h9" />
    </>,
  ),
  search: stroke(
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </>,
  ),
  trophy: stroke(
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M16 5h3v2a3 3 0 0 1-3 3M8 5H5v2a3 3 0 0 0 3 3M12 13v4M8.5 20h7M10 17h4" />
    </>,
  ),
  heart: stroke(<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />),
  lock: stroke(
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>,
  ),
  calendar: stroke(
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>,
  ),
  mail: stroke(
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>,
  ),
  share: stroke(
    <>
      <circle cx="6" cy="12" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <circle cx="18" cy="18" r="2.2" />
      <path d="m8 11 8-4M8 13l8 4" />
    </>,
  ),
  pin: stroke(
    <>
      <path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>,
  ),
  play: function PlayIcon({ className }) {return (
      <svg viewBox="0 0 24 24" className={cn("size-4", className)} fill="currentColor" aria-hidden="true">
        <path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.4-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5Z" />
      </svg>
    );
  } };

export function SocialIcon({id, className }) {const c = cn("size-5", className);
  switch (id) {
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true">
          <path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.5l11.2 14.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true">
          <path d="M16.6 3c.4 2.2 1.8 3.6 4 3.8v3.1a7.4 7.4 0 0 1-4-1.2v6.4A5.9 5.9 0 1 1 10.7 9.2v3.2a2.8 2.8 0 1 0 2.8 2.8V3h3.1Z" />
        </svg>
      );
    case "twitch":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true">
          <path d="M4.3 2 3 5.4V19h4.6v2.5h2.6l2.5-2.5h3.7L21 14.4V2H4.3Zm15 11.6-2.9 2.9h-4.6l-2.5 2.5v-2.5H5.4V3.7h13.9v9.9ZM16.4 7v5h-1.7V7h1.7Zm-4.6 0v5h-1.7V7h1.7Z" />
        </svg>
      );
    case "reddit":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true">
          <path d="M12 7.5c2.5 0 4.7.7 6.2 1.9a2 2 0 1 1 2.2 3.2l.1.7c0 3.4-3.8 6.2-8.5 6.2s-8.5-2.8-8.5-6.2l.1-.7a2 2 0 1 1 2.2-3.2C7.3 8.2 9.5 7.5 12 7.5Zm-3 4.3a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm6 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm-5.6 4.1a.5.5 0 0 0-.4.8c.7.7 1.8 1 3 1s2.3-.3 3-1a.5.5 0 1 0-.7-.7c-.5.4-1.3.7-2.3.7s-1.8-.3-2.3-.7a.5.5 0 0 0-.3-.1ZM16.5 3a1.5 1.5 0 1 1-1.4 2l-2.6-.6-.8 3.1h-1l.9-3.6a.5.5 0 0 1 .6-.4l3 .7A1.5 1.5 0 0 1 16.5 3Z" />
        </svg>
      );
    case "discord":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true">
          <path d="M19.5 5.3A16.5 16.5 0 0 0 15.4 4l-.5 1a15.3 15.3 0 0 0-5.8 0l-.5-1a16.5 16.5 0 0 0-4.1 1.3C1.9 9.2 1.2 13 1.6 16.8a16.6 16.6 0 0 0 5 2.5l1.1-1.7a10.8 10.8 0 0 1-1.7-.8l.4-.3a11.8 11.8 0 0 0 11.2 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.5 16.5 0 0 0 5-2.5c.5-4.4-.7-8.2-2.9-11.5ZM8.8 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
        </svg>
      );
    default:
      return null;
  }
}

/* ── Buttons ────────────────────────────────────────────────── */
const VARIANTS = {primary: { root: "bg-[#00e9fa] text-[#0c0c0e] hover:bg-[#dbff85]", dot: "bg-[#0c0c0e] text-[#00e9fa]" },
  secondary: {root: "border border-[var(--rule)] text-[var(--ink)] hover:border-fg", dot: "bg-[var(--ink)] text-[var(--canvas)]" },
  dark: {root: "bg-[#0c0c0e] text-[#f1f0ea] hover:bg-black", dot: "bg-[#00e9fa] text-[#0c0c0e]" },
  light: {root: "bg-[#f1f0ea] text-[#0c0c0e] hover:bg-white", dot: "bg-[#0c0c0e] text-[#f1f0ea]" } };
/** Label + optional caption, rolling text and a sliding arrow (miscstudio-style). */
export function Button({ label, caption, variant = "primary", href, onClick, type = "button", className, icon, external, disabled, cursor }) {const { sfx } = useGame();
  const v = VARIANTS[variant];
  const cls = cn(
    "group relative inline-flex min-h-14 items-center justify-between gap-5 rounded-full py-2 pl-6 pr-2 text-left text-[15px] font-medium leading-tight tracking-[-0.01em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50",
    v.root,
    className,
  );
  const glyph = icon ?? <Icon.arrow />;
  const content = (
    <>
      <span className="flex flex-col">
        <RollText>{label}</RollText>
        {caption && <span className="mt-0.5 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] font-normal uppercase tracking-[0.1em] opacity-60">{caption}</span>}
      </span>
      <span className={cn("relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full", v.dot)}>
        <span className="flex transition-transform duration-500 ease-out-expo group-hover:translate-x-[180%]">{glyph}</span>
        <span className="absolute flex -translate-x-[180%] transition-transform duration-500 ease-out-expo group-hover:translate-x-0">{glyph}</span>
      </span>
    </>
  );
  const handle = () => {sfx("click");
    onClick?.();
  };
  if (href)
    return (
      <a href={href} onClick={handle} className={cls} target={external ? "_blank" : undefined} rel={external ? "noreferrer noopener" : undefined} data-cursor={cursor}>
        {content}
      </a>
    );
  return (
    <button type={type} onClick={handle} disabled={disabled} className={cls} data-cursor={cursor}>
      {content}
    </button>
  );
}

export function Chip({children, active, onClick, className }) {return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
        active ? "border-fg bg-[var(--ink)] text-[var(--canvas)]" : "border-[var(--rule)] text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function LiveDot({className, color = "bg-[#4ade80]" }) {return (
    <span className={cn("relative inline-flex size-2 shrink-0", className)}>
      <span className={cn("absolute inset-0 animate-ping-slow rounded-full", color)} />
      <span className={cn("relative inline-flex size-2 rounded-full", color)} />
    </span>
  );
}

/* ── Typography ─────────────────────────────────────────────── */
export function Overline({index, children, className }) {return (
    <p className={cn("flex items-center gap-3 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]", className)}>
      {index && <span className="text-[var(--ink)]">({index})</span>}
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  );
}

const TITLE_SIZES = {md: "text-[clamp(2rem,1.3rem_+_2.4vw,3.6rem)]",
  lg: "text-[clamp(2.5rem,1.5rem_+_3.6vw,5.4rem)]",
  xl: "text-[clamp(3rem,1.5rem_+_6vw,8rem)]" };

/** Two clipped sentences — the second drops to fg-soft (miscstudio pattern). */
export function SectionTitle({lead, soft, className, size = "lg", sheen, as = "h2" }) {const [ref, inView] = useInView({ threshold: 0.3 });
  const Tag = as;
  return (
    // leading goes AFTER the font-size class: tailwind-merge drops a leading-* that precedes a text-size class
    <Tag ref={ref} className={cn("font-medium tracking-[-0.045em] text-balance", TITLE_SIZES[size], "leading-[0.95]", inView && "is-in", className)}>
      <span className="line-mask">
        <span>{lead}</span>
      </span>
      {soft && (
        <span className="line-mask">
          <span className={cn("text-[var(--ink-soft)]", sheen && "sheen")} style={{ transitionDelay: "90ms" }}>
            {soft}
          </span>
        </span>
      )}
    </Tag>
  );
}

export function Reveal({children, className, delay = 0 }) {const [ref, inView] = useInView();
  return (
    <div ref={ref} className={cn("reveal", inView && "is-in", className)} style={{ "--d": `${delay}ms` }}>
      {children}
    </div>
  );
}

export function CountUp({to, decimals = 0, duration = 1800, prefix = "", suffix = "", className }) {const [ref, inView] = useInView({ threshold: 0.4 });
  const [val, setVal] = useState(0);
  useEffect(() => {if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setVal(to * e);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  const formatted = val.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function Marquee({children, reverse, duration = 40, className }) {return (
    <div className={cn("group flex overflow-hidden", className)}>
      <div
        className={cn("flex w-max shrink-0 group-hover:[animation-play-state:paused]", reverse ? "animate-marquee-rev" : "animate-marquee")}
        style={{ "--marquee-duration": `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Counter({current, total, className }) {return (
    <span className={cn("font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] tracking-[0.14em] text-[var(--ink-soft)] tabular-nums", className)}>
      <b className="font-semibold text-[var(--ink)]">{pad(current)}</b> / {pad(total)}
    </span>
  );
}

/** vensaone-style pagination: neighbours shrink with distance. */
export function Dots({count, active, onSelect, className }) {return (
    <div className={cn("flex items-center", className)}>
      {Array.from({ length: count }, (_, i) => {const d = Math.abs(i - active);
        const scale = d === 0 ? 1 : d === 1 ? 0.6 : 0.35;
        return (
          <button key={i} type="button" aria-label={`Ir a ${i + 1}`} onClick={() => onSelect?.(i)} className="p-1.5">
            <span className={cn("block size-2 rounded-full bg-current transition-all duration-300 ease-out-expo", d === 0 ? "opacity-100" : "opacity-50")} style={{ transform: `scale(${scale})` }} />
          </button>
        );
      })}
    </div>
  );
}

/* ── Modal ──────────────────────────────────────────────────── */
export function Modal({open, onClose, children, className, label }) {const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef(null);
  useScrollLock(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      return () => cancelAnimationFrame(r);
    }
    setVisible(false);
    const t = window.setTimeout(() => setMounted(false), 420);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {if (!open) return;
    const prev = document.activeElement ?? null;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => panelRef.current?.focus(), 60);
    return () => {window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      prev?.focus?.();
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 md:p-6">
      <div className={cn("absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-500", visible ? "opacity-100" : "opacity-0")} onClick={onClose} />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "relative w-full outline-none transition-all duration-500 ease-out-expo",
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.98] opacity-0",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function PlatformChip({children, className }) {return <span className={cn("rounded-full border border-current/25 px-2.5 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.08em]", className)}>{children}</span>;
}
