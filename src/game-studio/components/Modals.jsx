import {useEffect, useRef, useState } from "react";
import {useGame } from '../context/GameContext';
import {IMG, TRAILER_URL } from '../data/content';
import {Icon, Modal, XMark } from './ui';
import {cn } from '../utils/cn';

const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

function ageFrom(d, m, y) {const now = new Date();
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age--;
  return age;
}

/** Trailer with a PEGI 16 age gate, like AAA publishers do for mature content. */
export function TrailerModal() {const { trailerOpen, closeTrailer, unlock } = useGame();
  const [verified, setVerified] = useState(() => {try {
      return sessionStorage.getItem("xlerion-age") === "ok";
    } catch {return false;
    }
  });
  const [dob, setDob] = useState({ d: "", m: "", y: "" });
  const [error, setError] = useState(null);
  const [denied, setDenied] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {if (!trailerOpen) videoRef.current?.pause();
  }, [trailerOpen]);

  const submit = (e) => {e.preventDefault();
    const d = Number(dob.d);
    const m = Number(dob.m);
    const y = Number(dob.y);
    if (!d || !m || !y) {
      setError("Completa tu fecha de nacimiento.");
      return;
    }
    const date = new Date(y, m - 1, d);
    if (date.getMonth() !== m - 1 || date > new Date()) {setError("Esa fecha no es válida.");
      return;
    }
    if (ageFrom(d, m, y) >= 16) {try {
        sessionStorage.setItem("xlerion-age", "ok");
      } catch {/* ignore */
      }
      setVerified(true);
      setError(null);
    } else setDenied(true);
  };

  const years = Array.from({length: 90 }, (_, i) => new Date().getFullYear() - i);

  return (
    <Modal open={trailerOpen} onClose={closeTrailer} className="max-w-6xl" label="Tráiler de TOTAL DARKNESS">
      <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-black text-white">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 md:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <XMark className="size-5 shrink-0 text-[#00e9fa]" />
            <p className="truncate text-sm font-medium tracking-tight">
              TOTAL DARKNESS <span className="text-white/50">— Tráiler de anuncio</span>
            </p>
            <span className="hidden rounded border border-white/30 px-1.5 py-0.5 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] sm:inline">PEGI 16</span>
          </div>
          <button onClick={closeTrailer} className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20" aria-label="Cerrar tráiler">
            <Icon.close />
          </button>
        </div>

        {verified ? (
          <div className="relative">
            <video
              ref={videoRef}
              src={TRAILER_URL}
              poster={IMG.aetherfallKey}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full bg-black"
              onPlay={() => unlock("trailer")}
            />
            <div className="pointer-events-none absolute left-4 top-4 md:left-6 md:top-6">
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.2em] text-white/70">XLERION presenta</p>
              <p className="text-2xl font-semibold tracking-[-0.05em] md:text-4xl">TOTAL DARKNESS</p>
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.2em] text-[#00e9fa]">20 · 05 · 2027</p>
            </div>
          </div>
        ) : (
          <div className="relative grid aspect-auto min-h-[440px] place-items-center p-6 md:aspect-video md:min-h-0">
            <img src={IMG.aetherfallKey} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 blur-sm" />
            <div className="absolute inset-0 bg-black/50" />
            {denied ? (
              <div className="relative max-w-md text-center">
                <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[#ff5a36]">Contenido restringido</p>
                <p className="mt-3 text-2xl font-semibold tracking-tight">Lo sentimos, no puedes ver este contenido.</p>
                <p className="mt-3 text-white/60">TOTAL DARKNESS está clasificado PEGI 16. Echa un vistazo a Tiny Orbits, apto para todas las edades.</p>
                <button onClick={closeTrailer} className="mt-6 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#0c0c0e]">
                  Volver
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="relative w-full max-w-md text-center" noValidate>
                <span className="mx-auto grid size-14 place-items-center rounded-xl border-2 border-white font-['JetBrains_Mono',ui-monospace,monospace] text-xl font-bold">16</span>
                <p className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">Introduce tu fecha de nacimiento</p>
                <p className="mt-2 text-sm text-white/60">Este tráiler contiene escenas de violencia fantástica. Solo lo usamos para verificar tu edad.</p>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  <select aria-label="Día" value={dob.d} onChange={(e) => setDob({ ...dob, d: e.target.value })} className="rounded-xl border border-white/20 bg-black/60 px-3 py-3 text-sm">
                    <option value="">Día</option>
                    {Array.from({ length: 31 }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                  <select aria-label="Mes" value={dob.m} onChange={(e) => setDob({ ...dob, m: e.target.value })} className="rounded-xl border border-white/20 bg-black/60 px-3 py-3 text-sm">
                    <option value="">Mes</option>
                    {MONTHS.map((mo, i) => (
                      <option key={mo} value={i + 1}>
                        {mo}
                      </option>
                    ))}
                  </select>
                  <select aria-label="Año" value={dob.y} onChange={(e) => setDob({ ...dob, y: e.target.value })} className="rounded-xl border border-white/20 bg-black/60 px-3 py-3 text-sm">
                    <option value="">Año</option>
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
                {error && <p className="mt-3 text-sm text-[#ff5a36]">{error}</p>}
                <button type="submit" className="mt-5 w-full rounded-full bg-[#00e9fa] py-3.5 text-sm font-semibold text-[#0c0c0e] transition-colors hover:bg-white">
                  Ver tráiler
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}

const PLATFORMS = [
  {id: "ps5", name: "PlayStation 5", note: "PlayStation Store", mark: "PS" },
  {id: "xbox", name: "Xbox Series X|S", note: "Microsoft Store · Smart Delivery", mark: "XB" },
  {id: "steam", name: "PC — Steam", note: "Compatible con Steam Deck (objetivo)", mark: "ST" },
  {id: "epic", name: "PC — Epic Games Store", note: "Progreso cruzado incluido", mark: "EG" },
];

/** Wishlist / pre-order flow: choose a platform → confirmation. */
export function WishlistModal() {const { wishlist, closeWishlist, unlock, setWishlisted, sfx } = useGame();
  const [step, setStep] = useState("pick");
  const [platform, setPlatform] = useState(null);

  useEffect(() => {if (wishlist.open) {
      setStep("pick");
      setPlatform(null);
    }
  }, [wishlist.open]);

  const chosen = PLATFORMS.find((p) => p.id === platform);
  const confirm = () => {if (!chosen) return;
    setWishlisted(chosen.name);
    unlock("wishlist");
    sfx("coin");
    setStep("done");
  };

  return (
    <Modal open={wishlist.open} onClose={closeWishlist} className="max-w-2xl" label="Añadir TOTAL DARKNESS a la lista de deseos">
      <div className="surface-coal overflow-hidden rounded-[1.5rem] border border-white/10 bg-[var(--canvas)]">
        <div className="relative h-40 overflow-hidden md:h-48">
          <img src={IMG.aetherfallKey} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent" />
          <button onClick={closeWishlist} className="glass absolute right-4 top-4 grid size-10 place-items-center rounded-full" aria-label="Cerrar">
            <Icon.close />
          </button>
          <div className="absolute bottom-4 left-6">
            <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.16em] text-[#00e9fa]">{wishlist.edition ? `Reserva · Edición ${wishlist.edition}` : "Lista de deseos"}</p>
            <p className="text-3xl font-semibold tracking-[-0.05em]">TOTAL DARKNESS</p>
          </div>
        </div>

        {step === "pick" ? (
          <div className="p-6">
            <p className="text-lg font-medium tracking-tight">Elige tu plataforma</p>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">Te avisaremos en cuanto abra la reserva en tu tienda y el día del lanzamiento.</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setPlatform(p.id);
                    sfx("click");
                  }}
                  aria-pressed={platform === p.id}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors",
                    platform === p.id ? "border-[#00e9fa] bg-[#00e9fa]/10" : "border-[var(--rule)] hover:border-[var(--ink)]/40"
                  )}
                >
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl font-['JetBrains_Mono',ui-monospace,monospace] text-xs font-bold", platform === p.id ? "bg-[#00e9fa] text-[#0c0c0e]" : "bg-white/10")}>
                    {p.mark}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium tracking-tight">{p.name}</span>
                    <span className="block truncate text-xs text-[var(--ink-soft)]">{p.note}</span>
                  </span>
                </button>
              ))}
            </div>
            <button
              onClick={confirm}
              disabled={!chosen}
              className="mt-6 w-full rounded-full bg-[#00e9fa] py-3.5 text-sm font-semibold text-[#0c0c0e] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {wishlist.edition ? `Reservar edición ${wishlist.edition}` : "Añadir a la lista de deseos"}
            </button>
          </div>
        ) : (
          <div className="p-6 text-center md:p-10">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#00e9fa] text-[#0c0c0e]">
              <Icon.check className="size-7" />
            </span>
            <p className="mt-5 text-2xl font-semibold tracking-tight">¡Hecho! Nos vemos en el cielo.</p>
            <p className="mx-auto mt-2 max-w-sm text-[var(--ink-soft)]">
              TOTAL DARKNESS está en tu lista de {chosen?.name}
              {wishlist.edition ? ` (edición ${wishlist.edition})` : ""}. Te avisaremos el día del lanzamiento.
            </p>
            <button onClick={closeWishlist} className="mt-6 rounded-full border border-[var(--rule)] px-6 py-3 text-sm transition-colors hover:border-white hover:text-white">
              Seguir explorando
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
