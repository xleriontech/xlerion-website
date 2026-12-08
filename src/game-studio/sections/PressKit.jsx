import {useState } from "react";
import {useGame } from '../context/GameContext';
import { BRAND_COLORS, FACTS, FAQ as FAQ_DATA } from "../data/content";
import {copyText, downloadFile, requestContact } from '../lib/hooks';
import {Icon, MARK_PATHS, Overline, Reveal, RollText, SectionTitle, XMark } from '../components/ui';
import {cn } from '../utils/cn';

const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 96" width="900" height="288"><rect width="300" height="96" rx="12" fill="#0A0A0B"/><g transform="translate(16 16)" fill="#00e9fa">${MARK_PATHS.map(
  (d) => `<path d="${d}"/>`,
).join("")}</g><text x="94" y="63" fill="#F1F0EA" font-family="Inter Tight, Inter, Helvetica, Arial, sans-serif" font-size="42" font-weight="600" letter-spacing="-2">XLERION</text></svg>`;

const factSheet = () =>
  [
    "XLERION INTERACTIVE — HOJA DE DATOS",
    "====================================",
    ...FACTS.map(([k, v]) => `${k}: ${v}`),
    "",
    "Juegos",
    "- TOTAL DARKNESS (20 de mayo de 2027) · RPG de acción, mundo abierto · PS5, Xbox Series X|S, PC",
    "- Velocity Rift (2025) · Carreras antigravedad · PS5, Xbox Series X|S, PC, Switch 2",
    "- Hollow Lantern (2023) · Metroidvania · PC, PS5, Switch",
    "- Tiny Orbits (2021) · Puzles cozy · PC, Switch, iOS, Android",
    "",
    "Premios destacados",
    "- Gamescom Awards 2026 · Mejor juego de la feria (TOTAL DARKNESS)",
    "- The Game Awards 2025 · Mejor juego de carreras (Velocity Rift)",
    "- BAFTA Games Awards 2024 · Logro artístico (Hollow Lantern)",
    "- IGF 2022 · Excelencia en diseño (Tiny Orbits)",
    "",
    "Contacto de prensa: press@xlerion.com.co",
  ].join("\n");

const DOWNLOADS = [
  {id: "logo", title: "Logotipos XLERION", meta: "SVG · Vectorial", action: "download" },
  {id: "facts", title: "Hoja de datos del estudio", meta: "TXT · 1 KB", action: "download" },
  {id: "kit-aetherfall", title: "Kit de prensa TOTAL DARKNESS", meta: "ZIP · 148 MB · Con embargo", action: "request" },
  {id: "kit-velocity", title: "Kit de prensa Velocity Rift", meta: "ZIP · 212 MB", action: "request" },
  {id: "team", title: "Fotos del equipo directivo", meta: "JPG · 36 MB", action: "request" },
];

export function PressKit() {const [copied, setCopied] = useState(null);
  const { sfx } = useGame();

  const handle = (id, action) => {sfx("click");
    if (action === "request") return requestContact("prensa");
    if (id === "logo") downloadFile("xlerion-logo.svg", LOGO_SVG, "image/svg+xml");
    if (id === "facts") downloadFile("xlerion-hoja-de-datos.txt", factSheet());
  };

  const copyHex = async (hex) => {if (await copyText(hex)) {
      setCopied(hex);
      sfx("coin");
      window.setTimeout(() => setCopied(null), 1500);
    }
  };

  return (
    <section id="prensa" data-section="prensa" className="surface-paper relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline index="14">Sala de prensa</Overline>
            <SectionTitle className="mt-8" lead="Todo lo que necesitas." soft="En un solo clic." />
          </div>
          <p className="self-end text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-4 lg:col-start-9">
            Logotipos, datos y kits de prensa con capturas en 4K. Si necesitas una entrevista o una clave para tu análisis, escríbenos.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Hoja de datos</p>
            <dl className="mt-4 border-t border-[var(--rule)]">
              {FACTS.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-[var(--rule)] py-3.5">
                  <dt className="text-[var(--ink-soft)]">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Colores de marca · clic para copiar</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BRAND_COLORS.map((c) => (
                <button key={c.hex} onClick={() => copyHex(c.hex)} className={cn("flex aspect-square flex-col justify-between rounded-2xl p-4 text-left transition-transform duration-300 hover:-translate-y-1", c.cls)}>
                  <span className="text-sm font-medium">{c.name}</span>
                  <span className="flex items-center gap-1.5 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px]">
                    {copied === c.hex ? (
                      <>
                        <Icon.check className="size-3" /> Copiado
                      </>
                    ) : (
                      <>
                        <Icon.copy className="size-3" /> {c.hex}
                      </>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="dots relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#0c0c0e] text-[#f1f0ea] [--dot-field:rgb(255_255_255/0.07)]">
                <div className="flex items-center gap-4">
                  <XMark className="size-16 text-[#00e9fa] md:size-20" />
                  <span className="text-[clamp(2.6rem,2rem_+_2.4vw,4.6rem)] font-semibold tracking-[-0.05em]">XLERION</span>
                </div>
                <span className="absolute bottom-4 left-5 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.16em] text-white/50">Logotipo principal · Volt sobre Void</span>
              </div>
            </Reveal>
            <ul className="mt-6 border-t border-[var(--rule)]">
              {DOWNLOADS.map((d) => (
                <li key={d.id} className="border-b border-[var(--rule)]">
                  <button onClick={() => handle(d.id, d.action)} className="group flex w-full items-center justify-between gap-4 py-5 text-left">
                    <span>
                      <span className="block text-lg font-medium tracking-tight">{d.title}</span>
                      <span className="mt-0.5 block font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em] text-[var(--ink-soft)]">{d.meta}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 text-sm">
                      <RollText className="hidden sm:inline-flex">{d.action === "download" ? "Descargar" : "Solicitar acceso"}</RollText>
                      <span className="grid size-10 place-items-center rounded-full border border-[var(--rule)] transition-all duration-500 group-hover:border-[#0c0c0e] group-hover:bg-[#0c0c0e] group-hover:text-[#00e9fa]">
                        {d.action === "download" ? <Icon.download /> : <Icon.lock />}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[var(--ink-soft)]">
              Contacto de prensa:{" "}
              <a href="mailto:press@xlerion.com.co" className="text-[var(--ink)] underline underline-offset-4 hover:text-[#7b5cff]">
                press@xlerion.com.co
              </a>{" "}
              · Respondemos en 24 h laborables.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* miscstudio FAQ: questions grouped by theme, single-open accordion */
export function FAQ() {const [open, setOpen] = useState("0-0");
  const { sfx } = useGame();
  return (
    <section id="faq" data-section="faq" className="surface-paper relative border-t border-[var(--rule)] bg-[var(--canvas)]">
      <div className="shell grid gap-12 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Overline index="15">FAQ</Overline>
            <SectionTitle className="mt-8" size="md" lead="Tus preguntas." soft="Nuestras respuestas." />
            <p className="mt-8 max-w-sm text-lg leading-relaxed text-[var(--ink-soft)]">¿No está en la lista? Pregúntanos en el formulario. Respondemos en menos de 48 horas.</p>
            <button onClick={() => requestContact("soporte")} className="group mt-6 inline-flex items-center gap-2 font-medium">
              <RollText hoverClass="text-[#7b5cff]">Hacer una pregunta</RollText>
              <Icon.arrow />
            </button>
          </div>
        </div>
        <div className="space-y-12 lg:col-span-7 lg:col-start-6">
          {FAQ_DATA.map((g, gi) => (
            <div key={g.group}>
              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">{g.group}</p>
              <ul className="mt-4 border-t border-[var(--rule)]">
                {g.items.map((it, ii) => {
                  const id = `${gi}-${ii}`;
                  const isOpen = open === id;
                  return (
                    <li key={it.q} className="border-b border-[var(--rule)]">
                      <button
                        onClick={() => {
                          sfx("click");
                          setOpen(isOpen ? null : id);
                        }}
                        aria-expanded={isOpen}
                        className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                      >
                        <span className="text-[clamp(1.1rem,1rem_+_0.4vw,1.35rem)] font-medium tracking-tight">{it.q}</span>
                        <span
                          className={cn(
                            "grid size-9 shrink-0 place-items-center rounded-full border border-[var(--rule)] transition-all duration-500",
                            isOpen ? "rotate-45 border-[#0c0c0e] bg-[#0c0c0e] text-[#f1f0ea]" : "group-hover:border-fg",
                          )}
                        >
                          <Icon.plus />
                        </span>
                      </button>
                      <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out-expo", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                        <div className="overflow-hidden">
                          <p className="max-w-2xl pb-6 leading-relaxed text-[var(--ink-soft)]">{it.a}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
