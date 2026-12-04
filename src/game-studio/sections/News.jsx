import {useRef, useState } from "react";
import {useGame } from '../context/GameContext';
import {NEWS, NEWS_CATEGORIES } from '../data/content';
import {copyText, formatDate, scrollToId } from '../lib/hooks';
import {Chip, Em, Icon, Modal, Overline, RollText, SectionTitle } from '../components/ui';
import {cn } from '../utils/cn';

export function News() {const [cat, setCat] = useState("Todo");
  const [item, setItem] = useState(null);
  const [modal, setModal] = useState(false);
  const [preview, setPreview] = useState(null);
  const previewRef = useRef(null);
  const { sfx } = useGame();
  const list = NEWS.filter((n) => cat === "Todo" || n.category === cat);
  const [featured, ...rest] = list;

  const openItem = (n) => {sfx("open");
    setItem(n);
    setModal(true);
  };
  const onMove = (e) => {const el = previewRef.current;
    if (el) el.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 80}px, 0)`;
  };

  return (
    <section id="noticias" data-section="noticias" className="surface-void relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Overline index="09">Noticias</Overline>
            <SectionTitle className="mt-8" lead="Desde el estudio." soft="Anuncios, diarios y parches." />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar noticias">
            {NEWS_CATEGORIES.map((c) => (
              <Chip
                key={c}
                active={cat === c}
                onClick={() => {
                  setCat(c);
                  sfx("click");
                }}
              >
                {c}
              </Chip>
            ))}
          </div>
        </div>

        {featured && (
          <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12">
            <button onClick={() => openItem(featured)} data-cursor="Leer" className="group text-left lg:col-span-6">
              <div className="overflow-hidden rounded-[1.5rem]">
                <img
                  src={featured.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
                />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                <span className="rounded-full bg-[#00e9fa] px-2.5 py-1 text-[#0c0c0e]">{featured.category}</span>
                <span>{formatDate(featured.date)}</span>
                <span>· {featured.read}</span>
              </div>
              <h3 className="mt-4 text-balance text-[clamp(1.8rem,1.3rem_+_1.6vw,2.9rem)] font-medium leading-[1.02] tracking-[-0.04em]">{featured.title}</h3>
              <p className="mt-3 text-lg text-[var(--ink-soft)]">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-medium">
                <RollText hoverClass="text-[#00e9fa]">Leer artículo</RollText>
                <Icon.arrow />
              </span>
            </button>

            <div className="lg:col-span-6" onMouseMove={onMove} onMouseLeave={() => setPreview(null)}>
              <ul className="border-t border-[var(--rule)]">
                {rest.map((n) => (
                  <li key={n.id}>
                    <button
                      onClick={() => openItem(n)}
                      onMouseEnter={() => setPreview(n.image)}
                      className="group grid w-full grid-cols-[1fr_auto] items-center gap-6 border-b border-[var(--rule)] py-6 text-left"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-3 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                          <span className="text-[#00e9fa]">{n.category}</span>
                          <span>{formatDate(n.date)}</span>
                          <span>· {n.read}</span>
                        </div>
                        <p className="mt-2 text-[clamp(1.15rem,1rem_+_0.5vw,1.5rem)] font-medium leading-snug tracking-[-0.025em] transition-colors duration-300 group-hover:text-[#00e9fa]">
                          {n.title}
                        </p>
                      </div>
                      <span className="grid size-11 place-items-center rounded-full border border-[var(--rule)] transition-all duration-500 group-hover:border-[#00e9fa] group-hover:bg-[#00e9fa] group-hover:text-[#0c0c0e]">
                        <Icon.arrowUpRight />
                      </span>
                    </button>
                  </li>
                ))}
                {rest.length === 0 && <li className="border-b border-[var(--rule)] py-10 text-[var(--ink-soft)]">No hay más artículos en esta categoría por ahora.</li>}
              </ul>
              <button onClick={() => scrollToId("contacto")} className="group mt-8 inline-flex items-center gap-2 text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]">
                <Icon.mail />
                <RollText hoverClass="text-[#00e9fa]">Recibe las noticias en tu correo</RollText>
              </button>
            </div>
          </div>
        )}
      </div>

      <div
        ref={previewRef}
        className={cn("pointer-events-none fixed left-0 top-0 z-30 hidden w-56 overflow-hidden rounded-xl shadow-2xl transition-opacity duration-300 lg:block", preview ? "opacity-100" : "opacity-0")}
        aria-hidden="true"
      >
        {preview && <img src={preview} alt="" className="aspect-[4/3] w-full object-cover" />}
      </div>

      <NewsModal
        item={item}
        open={modal}
        onClose={() => {
          sfx("close");
          setModal(false);
        }}
      />
    </section>
  );
}

function NewsModal({item, open, onClose }) {const lastRef = useRef(null);
  const [copied, setCopied] = useState(false);
  if (item) lastRef.current = item;
  const n = item ?? lastRef.current;

  const share = async () => {
    if (!n) return;
    const ok = await copyText(`${window.location.origin}${window.location.pathname}#noticias`);
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Modal open={open} onClose={onClose} className="max-w-3xl" label={n?.title}>
      {n && (
        <article className="surface-paper no-scrollbar max-h-[90svh] overflow-y-auto rounded-[1.5rem] bg-[var(--canvas)]">
          <div className="relative">
            <img src={n.image} alt="" className="aspect-[16/8] w-full object-cover" />
            <button onClick={onClose} className="glass absolute right-4 top-4 grid size-11 place-items-center rounded-full" aria-label="Cerrar artículo">
              <Icon.close />
            </button>
          </div>
          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
              <span className="rounded-full bg-[#0c0c0e] px-2.5 py-1 text-[#00e9fa]">{n.category}</span>
              <span>{formatDate(n.date)}</span>
              <span>· {n.read} de lectura</span>
            </div>
            <h3 className="mt-5 text-[clamp(1.8rem,1.3rem_+_2vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">{n.title}</h3>
            <p className="mt-4 text-xl leading-snug text-[var(--ink-soft)]">
              <Em>{n.excerpt}</Em>
            </p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed">
              {n.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-6">
              <p className="text-sm text-[var(--ink-soft)]">Publicado por el equipo de XLERION</p>
              <button onClick={share} className="flex items-center gap-2 rounded-full border border-[var(--rule)] px-4 py-2 text-sm transition-colors hover:border-fg">
                <Icon.share /> {copied ? "¡Enlace copiado!" : "Compartir"}
              </button>
            </div>
          </div>
        </article>
      )}
    </Modal>
  );
}
