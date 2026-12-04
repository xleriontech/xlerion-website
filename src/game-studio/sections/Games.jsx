import {useRef, useState } from "react";
import {useGame } from '../context/GameContext';
import {GAMES } from '../data/content';
import {Button, Chip, Counter, Em, Icon, Modal, Overline, PlatformChip, RollText, SectionTitle } from '../components/ui';
import {cn } from '../utils/cn';

const FILTERS = [
  {id: "all", label: "Todos" },
  {id: "AAA", label: "AAA" },
  {id: "Indie", label: "Indie" },
  {id: "upcoming", label: "Próximamente" },
];
const STATUS_LABEL = {out: "Disponible", upcoming: "Próximamente", classified: "Clasificado" };

export function Games() {const [filter, setFilter] = useState("all");
  const [hover, setHover] = useState(0);
  const [game, setGame] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [denied, setDenied] = useState(false);
  const { unlock, sfx } = useGame();
  const list = GAMES.filter((g) => (filter === "all" ? true : filter === "upcoming" ? g.status !== "out" : g.tier === filter));

  const open = (g) => {if (g.status === "classified") {
      setDenied(true);
      sfx("deny");
      unlock("classified");
      window.setTimeout(() => setDenied(false), 1800);
      return;
    }
    sfx("open");
    setGame(g);
    setModalOpen(true);
  };

  return (
    <section id="juegos" data-section="juegos" className="surface-paper relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline index="03">Juegos</Overline>
            <SectionTitle className="mt-8" lead="Hechos con cuidado." soft="Diseñados para durar." sheen />
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-5">
            <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
              Del AAA de mundo abierto al puzle cozy que cabe en el bolsillo. Cada juego tiene un equipo que lo cuida durante años después del lanzamiento.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar juegos">
                {FILTERS.map((f) => (
                  <Chip
                    key={f.id}
                    active={filter === f.id}
                    onClick={() => {
                      setFilter(f.id);
                      setHover(0);
                      sfx("click");
                    }}
                  >
                    {f.label}
                  </Chip>
                ))}
              </div>
              <Counter current={Math.min(hover + 1, list.length)} total={list.length} />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {list.map((g, i) => (
            <GameCard key={g.id} game={g} featured={i === 0 && list.length > 2} denied={denied} onOpen={() => open(g)} onHover={() => setHover(i)} />
          ))}
        </div>
      </div>
      <GameModal
        game={game}
        open={modalOpen}
        onClose={() => {
          sfx("close");
          setModalOpen(false);
        }}
      />
    </section>
  );
}

function GameCard({game: g, featured, denied, onOpen, onHover }) {const classified = g.status === "classified";
  return (
    <button
      onClick={onOpen}
      onMouseEnter={onHover}
      onFocus={onHover}
      data-cursor={classified ? "Bloqueado" : "Ver juego"}
      aria-label={classified ? "Proyecto clasificado" : `Ver ${g.title}`}
      className={cn(
        "group relative overflow-hidden rounded-[1.25rem] bg-[#0c0c0e] text-left text-[#f1f0ea]",
        featured ? "aspect-[4/5] sm:col-span-2 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[560px]" : "aspect-[4/5]",
        classified && denied && "animate-shake",
      )}
    >
      <img
        src={g.image}
        alt=""
        loading="lazy"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]",
          classified && "blur-[3px] grayscale",
        )}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35" />
      {classified && (
        <>
          <div className="pointer-events-none absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-volt/15 to-transparent" />
          <div className={cn("absolute inset-0 z-10 grid place-items-center transition-opacity duration-300", denied ? "opacity-100" : "opacity-0")}>
            <div className="rotate-[-6deg] border-2 border-ember bg-black/70 px-5 py-2 font-['JetBrains_Mono',ui-monospace,monospace] text-lg font-bold uppercase tracking-[0.2em] text-[#ff5a36]">Acceso denegado</div>
          </div>
        </>
      )}

      <div className="relative flex h-full flex-col justify-between p-5 md:p-7">
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              "rounded-full px-3 py-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.12em]",
              g.status === "out" && "bg-white/15 text-white backdrop-blur",
              g.status === "upcoming" && "bg-[#00e9fa] text-[#0c0c0e]",
              classified && "border border-ember/70 text-[#ff5a36]",
            )}
          >
            {STATUS_LABEL[g.status]}
          </span>
          <span className="flex items-center gap-2">
            {g.score && (
              <span className="grid size-9 place-items-center rounded-lg bg-[#00e9fa] font-['JetBrains_Mono',ui-monospace,monospace] text-sm font-bold text-[#0c0c0e]" title="Nota en Metacritic">
                {g.score}
              </span>
            )}
            <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-white/70">
              {g.tier} · {g.year}
            </span>
          </span>
        </div>

        <div>
          <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-white/60">
            {classified ? (
              <>
                <span className="redacted">████████</span> · <span className="redacted">██████</span>
              </>
            ) : (
              g.genre
            )}
          </p>
          <h3
            className={cn(
              "mt-2 font-semibold tracking-[-0.05em]",
              featured ? "text-[clamp(2.4rem,1.5rem_+_3.2vw,5rem)]" : "text-[clamp(2rem,1.5rem_+_1.6vw,3rem)]",
              "leading-[0.9]",
            )}
          >
            {g.title}
          </h3>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {classified ? (
                <PlatformChip className="flex items-center gap-1.5 text-white/75">
                  <Icon.lock className="size-3" /> Nivel de acceso 5
                </PlatformChip>
              ) : (
                g.platforms.map((p) => (
                  <PlatformChip key={p} className="text-white/85">
                    {p}
                  </PlatformChip>
                ))
              )}
            </div>
            <span className="flex shrink-0 items-center gap-2 text-sm font-medium">
              <RollText hoverClass="text-[#00e9fa]">{classified ? "Desclasificar" : g.status === "upcoming" ? "Descubrir" : "Ver juego"}</RollText>
              <Icon.arrowUpRight />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

function GameModal({game, open, onClose }) {const { openTrailer, openWishlist } = useGame();
  const lastRef = useRef(null);
  if (game) lastRef.current = game;
  const g = game ?? lastRef.current;

  return (
    <Modal open={open} onClose={onClose} className="max-w-5xl" label={g?.title}>
      {g && (
        <div className="surface-coal no-scrollbar max-h-[90svh] overflow-y-auto rounded-[1.5rem] border border-white/10 bg-[var(--canvas)]">
          <div className="relative aspect-[16/10] sm:aspect-[21/9]">
            <img src={g.image} alt={`Arte de ${g.title}`} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/20 to-transparent" />
            <button onClick={onClose} className="glass absolute right-4 top-4 grid size-11 place-items-center rounded-full" aria-label="Cerrar">
              <Icon.close />
            </button>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-white/65">
                {g.genre} · {g.year}
              </p>
              <h3 className="mt-2 text-[clamp(2.4rem,1.5rem_+_4vw,5.5rem)] font-semibold leading-[0.88] tracking-[-0.05em]">{g.title}</h3>
            </div>
          </div>

          <div className="grid gap-10 p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-7">
              <p className="text-2xl font-medium tracking-tight">
                <Em>{g.tagline}</Em>
              </p>
              <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">{g.description}</p>
              <ul className="mt-6 grid gap-2.5">
                {g.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Icon.check className="mt-0.5 size-4 shrink-0 text-[#00e9fa]" />
                    {f}
                  </li>
                ))}
              </ul>
              {g.quote && (
                <blockquote className="mt-8 border-l-2 border-[#00e9fa] pl-5">
                  <p className="text-xl font-medium leading-snug tracking-tight">«{g.quote.text}»</p>
                  <footer className="mt-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{g.quote.source}</footer>
                </blockquote>
              )}
            </div>

            <aside className="md:col-span-5">
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--rule)] bg-rule">
                {[
                  { k: "Estado", v: STATUS_LABEL[g.status] },
                  {k: "Clasificación", v: g.rating },
                  {k: "Metacritic", v: g.score ? String(g.score) : "—" },
                  {k: "Jugadores", v: g.players ?? "Por llegar" },
                ].map((s) => (
                  <div key={s.k} className="bg-[var(--canvas)] p-4">
                    <dt className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{s.k}</dt>
                    <dd className="mt-1 text-lg font-medium tracking-tight">{s.v}</dd>
                  </div>
                ))}
              </dl>
              {g.award && (
                <p className="mt-4 flex items-start gap-3 rounded-2xl border border-[var(--rule)] p-4 text-sm">
                  <Icon.trophy className="size-5 shrink-0 text-[#00e9fa]" />
                  {g.award}
                </p>
              )}
              <p className="mt-6 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Plataformas</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {g.platforms.map((p) => (
                  <PlatformChip key={p}>{p}</PlatformChip>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-2">
                {g.status === "upcoming" ? (
                  <>
                    <Button
                      label="Añadir a lista de deseos"
                      icon={<Icon.heart />}
                      onClick={() => {
                        onClose();
                        openWishlist();
                      }}
                    />
                    <Button
                      variant="secondary"
                      label="Ver tráiler"
                      icon={<Icon.play className="size-3.5" />}
                      onClick={() => {
                        onClose();
                        openTrailer();
                      }}
                    />
                  </>
                ) : (
                  g.stores?.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between rounded-full border border-[var(--rule)] px-5 py-3.5 transition-colors hover:border-[#00e9fa] hover:text-[#00e9fa]">
                      <span>Comprar en {s.label}</span>
                      <Icon.arrowUpRight />
                    </a>
                  ))
                )}
              </div>
            </aside>
          </div>
        </div>
      )}
    </Modal>
  );
}
