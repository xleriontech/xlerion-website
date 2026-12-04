import {useEffect, useRef, useState } from "react";

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Reveal-once (or toggle) visibility of an element. */
export function useInView(opts = {}) {const { once = true, threshold = 0.1, rootMargin = "0px 0px -8% 0px" } = opts;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      {threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);
  return [ref, inView];
}

/** 0 → 1 progress of an element. "sticky" = through its own scroll length, "through" = enter → leave viewport. */
export function useScrollProgress(ref, mode = "through") {const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const v = mode === "sticky" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
      setProgress(Math.round(clamp(v) * 1000) / 1000);
    };
    const onScroll = () => {if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, {passive: true });
    window.addEventListener("resize", onScroll);
    return () => {window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, mode]);
  return progress;
}

/** Live clock for a time zone, e.g. "14:32". */
export function useLocalTime(timeZone) {const format = () => {
    try {
      return new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(new Date());
    } catch {return "--:--";
    }
  };
  const [time, setTime] = useState(format);
  useEffect(() => {setTime(format());
    const id = window.setInterval(() => setTime(format()), 10000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return time;
}

const KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];

export function useKonami(onUnlock) {const cb = useRef(onUnlock);
  useEffect(() => {
    cb.current = onUnlock;
  });
  useEffect(() => {let i = 0;
    const onKey = (e) => {
      const k = e.key.toLowerCase();
      if (k === KONAMI[i]) {
        i++;
        if (i === KONAMI.length) {
          i = 0;
          cb.current();
        }
      } else if (k === "arrowup") i = i >= 2 ? 2 : 1;
      else i = 0;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

export function usePrefersReducedMotion() {const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fn = () => setReduced(m.matches);
    m.addEventListener("change", fn);
    return () => m.removeEventListener("change", fn);
  }, []);
  return reduced;
}

let locks = 0;
/** Ref-counted body scroll lock, safe with nested overlays. */
export function useScrollLock(active) {useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    if (locks === 0) {
      const sbw = window.innerWidth - html.clientWidth;
      html.style.overflow = "hidden";
      if (sbw > 0) html.style.paddingRight = `${sbw}px`;
    }
    locks++;
    return () => {locks = Math.max(0, locks - 1);
      if (locks === 0) {
        html.style.overflow = "";
        html.style.paddingRight = "";
      }
    };
  }, [active]);
}

export function scrollToId(id) {if (id === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export function downloadFile(filename, content, mime = "text/plain;charset=utf-8") {const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function copyText(text) {try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {ok = false;
    }
    ta.remove();
    return ok;
  }
}

/** Ask the contact form to pre-select a topic, then scroll to it. */
export function requestContact(topic) {window.dispatchEvent(new CustomEvent("xlr:contact", { detail: topic }));
  scrollToId("contacto");
}

const MONTHS = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
export function formatDate(iso) {const [y, m, d] = iso.split("-").map(Number);
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y}`;
}
export function dateParts(iso) {const [y, m, d] = iso.split("-").map(Number);
  return { day: String(d).padStart(2, "0"), month: MONTHS[m - 1], year: y };
}
