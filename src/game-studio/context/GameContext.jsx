import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {sound } from '../lib/sound';

/* ── Gamification layer (the differentiator) ─────────────────────
   Visiting zones and interacting with the site earns XP, levels and
   achievements. Progress is saved in localStorage.                 */
export const ACHIEVEMENTS = [
  {id: "boot", title: "Crawl inicial", desc: "Primera visita: como un bot de búsqueda, descubres el sitio por primera vez.", xp: 100, glyph: "◎" },
  {id: "scatter", title: "Señal de interacción", desc: "Interactúas con el hero: el engagement y la interacción son señales que valora el SEO.", xp: 100, glyph: "✶" },
  {id: "ignition", title: "Above the fold", desc: "Recorres la portada: el contenido visible y el scroll depth indican interés real.", xp: 150, glyph: "ϟ" },
  {id: "trailer", title: "Dwell time", desc: "Ves el tráiler: más tiempo de permanencia sugiere contenido relevante.", xp: 200, glyph: "◉" },
  {id: "wishlist", title: "Conversión", desc: "Añades a la lista de deseos: una microconversión medible.", xp: 200, glyph: "♡" },
  {id: "classified", title: "Acceso controlado", desc: "Intentas abrir contenido clasificado: como robots.txt, no todo debe indexarse.", xp: 250, glyph: "⊘" },
  {id: "arcade_play", title: "Interacción activa", desc: "Juegas en el Arcade: la interacción activa mejora señales de experiencia.", xp: 150, glyph: "◈" },
  {id: "arcade_score", title: "Rendimiento top", desc: "Superas 1.000 puntos: el rendimiento alto también importa en Core Web Vitals.", xp: 400, glyph: "»" },
  {id: "recruit", title: "Enlace interno", desc: "Abres una oferta: la navegación interna ayuda a distribuir autoridad y descubrir contenido.", xp: 150, glyph: "✚" },
  {id: "subscriber", title: "Lead orgánico", desc: "Te unes a la beta: una conversión originada desde contenido orgánico.", xp: 250, glyph: "✉" },
  {id: "audiophile", title: "Accesibilidad", desc: "Activas el sonido: la accesibilidad y control del usuario son buenas prácticas UX/SEO.", xp: 100, glyph: "♪" },
  {id: "explorer", title: "Crawl completo", desc: "Visitas todas las zonas: como un crawl completo, ninguna sección importante queda sin descubrir.", xp: 500, glyph: "◎" },
  {id: "konami", title: "Easter egg indexado", desc: "↑ ↑ ↓ ↓ ← → ← → B A. Hasta los secretos dejan señales.", xp: 500, glyph: "★", secret: true },
];

export const TRACKED_SECTIONS = [
  "estudio",
  "aetherfall",
  "juegos",
  "pilares",
  "tecnologia",
  "proceso",
  "arcade",
  "premios",
  "noticias",
  "comunidad",
  "hoja-de-ruta",
  "publishing",
  "carreras",
  "prensa",
  "faq",
  "contacto",
];

export const SECTION_LABELS = {estudio: "Estudio",
  aetherfall: "TOTAL DARKNESS",
  juegos: "Juegos",
  pilares: "Enfoque",
  tecnologia: "Tecnología",
  proceso: "Proceso",
  arcade: "Arcade",
  premios: "Premios",
  noticias: "Noticias",
  comunidad: "Comunidad",
  "hoja-de-ruta": "Hoja de ruta",
  publishing: "Publishing",
  carreras: "Carreras",
  prensa: "Prensa",
  faq: "FAQ",
  contacto: "Contacto" };

export const SECTION_XP = 50;

export const LEVELS = [
  {min: 0, rank: "Novato" },
  {min: 300, rank: "Aprendiz" },
  {min: 700, rank: "Explorador" },
  {min: 1200, rank: "Veterano" },
  {min: 1900, rank: "Élite" },
  {min: 2700, rank: "Maestro" },
  {min: 3600, rank: "Leyenda" },
];
const GameContext = createContext(null);
const STORAGE_KEY = "xlerion-save-v1";
function readSave(){try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {return {};
  }
}

export function GameProvider({children }) {const [initial] = useState(readSave);
  const [unlocked, setUnlocked] = useState(initial.unlocked ?? {});
  const [visited, setVisited] = useState(initial.visited ?? []);
  const [wishlisted, setWishlistedState] = useState(initial.wishlisted ?? null);
  const [booted, setBooted] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [xpPops, setXpPops] = useState([]);
  const [soundOn, setSoundOn] = useState(false);
  const [retro, setRetro] = useState(false);
  const [cabinetOpen, setCabinetOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [wishlist, setWishlist] = useState({open: false });

  const unlockedRef = useRef(unlocked);
  const visitedRef = useRef(new Set(visited));
  const soundRef = useRef(false);
  const keyRef = useRef(0);

  useEffect(() => {try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ unlocked, visited, wishlisted }));
    } catch {/* storage unavailable */
    }
  }, [unlocked, visited, wishlisted]);

  const pushPop = useCallback((amount, label) => {const key = ++keyRef.current;
    setXpPops((p) => [...p.slice(-3), { key, amount, label }]);
    window.setTimeout(() => setXpPops((p) => p.filter((x) => x.key !== key)), 1700);
  }, []);

  const unlock = useCallback(
    (id) => {if (unlockedRef.current[id]) return;
      const a = ACHIEVEMENTS.find((x) => x.id === id);
      if (!a) return;
      unlockedRef.current = { ...unlockedRef.current, [id]: Date.now() };
      setUnlocked(unlockedRef.current);
      const key = ++keyRef.current;
      setToasts((t) => [...t.slice(-2), { key, achievement: a }]);
      window.setTimeout(() => setToasts((t) => t.filter((x) => x.key !== key)), 5200);
      pushPop(a.xp, "Logro");
      sound.play("unlock");
    },
    [pushPop],
  );

  const visit = useCallback(
    (id) => {if (!TRACKED_SECTIONS.includes(id) || visitedRef.current.has(id)) return;
      visitedRef.current.add(id);
      setVisited(Array.from(visitedRef.current));
      pushPop(SECTION_XP, `Zona: ${SECTION_LABELS[id] ?? id}`);
    },
    [pushPop],
  );

  useEffect(() => {if (TRACKED_SECTIONS.every((s) => visited.includes(s))) unlock("explorer");
  }, [visited, unlock]);

  const reset = useCallback(() => {unlockedRef.current = {};
    visitedRef.current = new Set();
    setUnlocked({});
    setVisited([]);
  }, []);

  const xp = useMemo(() => {const fromAchievements = (Object.keys(unlocked)).reduce(
      (sum, id) => sum + (ACHIEVEMENTS.find((a) => a.id === id)?.xp ?? 0),
      0,
    );
    return fromAchievements + visited.filter((v) => TRACKED_SECTIONS.includes(v)).length * SECTION_XP;
  }, [unlocked, visited]);

  const levelInfo = useMemo(() => {let idx = 0;
    LEVELS.forEach((l, i) => {
      if (xp >= l.min) idx = i;
    });
    const cur = LEVELS[idx];
    const next = LEVELS[idx + 1];
    return {level: idx + 1,
      rank: cur.rank,
      nextLevelXp: next ? next.min : null,
      levelProgress: next ? (xp - cur.min) / (next.min - cur.min) : 1 };
  }, [xp]);

  const toggleSound = useCallback(() => {const next = !soundRef.current;
    soundRef.current = next;
    setSoundOn(next);
    sound.setEnabled(next);
    if (next) {
      sound.play("click");
      unlock("audiophile");
    }
  }, [unlock]);

  const sfx = useCallback((n) => sound.play(n), []);
  const openTrailer = useCallback(() => {sound.play("open");
    setTrailerOpen(true);
  }, []);
  const closeTrailer = useCallback(() => {sound.play("close");
    setTrailerOpen(false);
  }, []);
  const openWishlist = useCallback((edition) => {sound.play("open");
    setWishlist({ open, edition });
  }, []);
  const closeWishlist = useCallback(() => {sound.play("close");
    setWishlist((w) => ({ ...w, open: false }));
  }, []);
  const setWishlisted = useCallback((p) => setWishlistedState(p), []);

  const value = {booted,
    setBooted,
    unlocked,
    visited,
    xp,
    ...levelInfo,
    unlock,
    visit,
    reset,
    toasts,
    xpPops,
    sound: soundOn,
    toggleSound,
    sfx,
    retro,
    setRetro,
    cabinetOpen,
    setCabinetOpen,
    trailerOpen,
    openTrailer,
    closeTrailer,
    wishlist,
    openWishlist,
    closeWishlist,
    wishlisted,
    setWishlisted };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGame() {const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
