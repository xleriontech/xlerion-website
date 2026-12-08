import {useEffect, useState } from "react";
import {useGame } from '../context/GameContext';
import {EVENTS, IMG, ROADMAP, SOCIALS } from '../data/content';
import {dateParts, downloadFile, requestContact } from '../lib/hooks';
import {Button, Em, Icon, LiveDot, Overline, Reveal, SectionTitle, SocialIcon } from '../components/ui';
import {cn } from '../utils/cn';

export function Community() {const [online, setOnline] = useState(18402);
  useEffect(() => {
    const id = window.setInterval(() => setOnline((o) => Math.max(17000, Math.min(20500, o + Math.round((Math.random() - 0.5) * 140)))), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="comunidad" data-section="comunidad" className="surface-volt dots relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline index="10">Comunidad</Overline>
            <SectionTitle className="mt-8" size="xl" lead="Únete a la" soft={<Em>Vanguardia.</Em>} />
          </div>
          <p className="self-end text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-4 lg:col-start-9">
            Más de 4 millones de jugadores nos siguen. Probamos builds con vosotros, os escuchamos en directo y celebramos juntos cada lanzamiento.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="surface-void relative flex h-full flex-col justify-between gap-12 overflow-hidden rounded-[1.75rem] bg-[var(--canvas)] p-7 md:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[#7b5cff]/30 blur-3xl" aria-hidden="true" />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#7b5cff] text-white">
                    <SocialIcon id="discord" className="size-6" />
                  </span>
                  <div>
                    <p className="font-medium tracking-tight">Servidor oficial de Discord</p>
                    <p className="text-sm text-[var(--ink-soft)]">discord.gg/xlerion</p>
                  </div>
                </div>
                <span className="flex items-center gap-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                  <LiveDot /> En vivo
                </span>
              </div>
              <div className="relative grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[clamp(2.4rem,1.6rem_+_2.6vw,4.8rem)] font-medium leading-none tabular-nums tracking-[-0.05em]">342.118</p>
                  <p className="mt-2 text-[var(--ink-soft)]">miembros</p>
                </div>
                <div>
                  <p className="text-[clamp(2.4rem,1.6rem_+_2.6vw,4.8rem)] font-medium leading-none tabular-nums tracking-[-0.05em] text-[#00e9fa]">
                    {online.toLocaleString("es-ES")}
                  </p>
                  <p className="mt-2 text-[var(--ink-soft)]">en línea ahora</p>
                </div>
              </div>
              <div className="relative flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {["#aetherfall-beta", "#velocity-rift", "#fan-art", "#dev-qa"].map((c) => (
                    <span key={c} className="rounded-full bg-white/5 px-3 py-1.5 font-['JetBrains_Mono',ui-monospace,monospace] text-xs text-[var(--ink-soft)]">
                      {c}
                    </span>
                  ))}
                </div>
                <Button label="Unirse al Discord" caption="Gratis · 342 K miembros" href="https://discord.com" external icon={<Icon.arrowUpRight />} />
              </div>
            </article>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {SOCIALS.map((s, i) => (
              <Reveal key={s.id} delay={i * 60} className="h-full">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col justify-between gap-8 rounded-[1.25rem] border border-[var(--rule)] p-5 transition-colors duration-500 hover:border-[var(--ink)]/30">
                  <div className="flex items-center justify-between">
                    <SocialIcon id={s.id} />
                    <Icon.arrowUpRight className="opacity-50 transition-opacity group-hover:opacity-100" />
                  </div>
                  <div>
                    <p className="text-2xl font-medium tabular-nums tracking-tight">{s.followers}</p>
                    <p className="mt-1 text-sm opacity-70">
                      {s.name} · {s.handle}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-4">
          <figure className="relative overflow-hidden rounded-[1.75rem] bg-[#0c0c0e] text-[#f1f0ea]">
            <img src={IMG.community} alt="Final de la XLERION Cup 2025 en Madrid" loading="lazy" className="aspect-[4/5] w-full object-cover opacity-80 sm:aspect-[21/9]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 grid gap-6 p-6 md:grid-cols-12 md:p-10">
              <div className="md:col-span-6">
                <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[#00e9fa]">Esports · XLERION Cup 2025</p>
                <p className="mt-3 text-[clamp(1.6rem,1.2rem_+_1.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">Velocity Rift World Finals, Madrid.</p>
              </div>
              <div className="grid grid-cols-3 gap-4 self-end md:col-span-6">
                {[
                  ["12.000", "asistentes"],
                  ["4,1 M", "espectadores"],
                  ["250 K€", "en premios"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <p className="text-[clamp(1.4rem,1rem_+_1.4vw,2.4rem)] font-medium tracking-tight">{v}</p>
                    <p className="text-sm text-white/60">{l}</p>
                  </div>
                ))}
              </div>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-4 grid items-center gap-6 rounded-[1.75rem] border border-[var(--rule)] p-7 md:grid-cols-12 md:p-10">
          <div className="md:col-span-8">
            <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Programa de creadores XLR</p>
            <p className="mt-3 text-[clamp(1.5rem,1.1rem_+_1.4vw,2.5rem)] font-medium leading-tight tracking-[-0.035em]">
              ¿Haces streams, vídeos o fan art?{" "}
              <span className="text-[var(--ink-soft)]">Te damos claves anticipadas, recursos y una línea directa con el equipo.</span>
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Button variant="dark" label="Solicitar acceso" caption="Respuesta en 7 días" onClick={() => requestContact("creadores")} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Roadmap & events ───────────────────────────────────────── */
const Q_LABEL = {done: "Completado", now: "En curso", next: "Próximo" };

function todayIso() {const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/* status is computed from real dates, so the roadmap never goes stale */
function quarterStatus(r){const today = todayIso();
  if (r.end < today) return "done";
  if (r.start <= today) return "now";
  return "next";
}

function eventStatus(ev) {const today = todayIso();
  if (ev.end < today) return "past";
  if (ev.start <= today) return "live";
  return "upcoming";
}

function icsEscape(s) {return s.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function downloadIcs(ev) {const [y, m, d] = ev.end.split("-").map(Number);
  const endExclusive = new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10).replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//XLERION//Eventos//ES",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@xlerion.com.co`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ev.start.replace(/-/g, "")}`,
    `DTEND;VALUE=DATE:${endExclusive}`,
    `SUMMARY:${icsEscape(`${ev.name} · XLERION`)}`,
    `LOCATION:${icsEscape(ev.city)}`,
    `DESCRIPTION:${icsEscape(ev.desc)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  downloadFile(`${ev.id}.ics`, lines.join("\r\n"), "text/calendar;charset=utf-8");
}

export function Roadmap() {const { sfx } = useGame();
  const statuses = ROADMAP.map((r) => quarterStatus(r));
  const nowIdx = statuses.indexOf("now");
  const doneCount = statuses.filter((s) => s === "done").length;
  const progress = nowIdx >= 0 ? (nowIdx + 0.5) / ROADMAP.length : doneCount / ROADMAP.length;

  return (
    <section id="hoja-de-ruta" data-section="hoja-de-ruta" className="surface-void relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline index="11">Hoja de ruta y eventos</Overline>
            <SectionTitle className="mt-8" lead="Lo que viene." soft="Marca la fecha." />
          </div>
          <p className="self-end text-lg leading-relaxed text-[var(--ink-soft)] lg:col-span-4 lg:col-start-9">
            Nuestro plan para los próximos meses, a la vista de todos. Las fechas pueden moverse, pero siempre te contaremos por qué.
          </p>
        </div>

        <div className="relative mt-14 md:mt-20">
          <div className="absolute inset-x-0 top-[7px] hidden h-px bg-rule md:block">
            <div className="h-full bg-[#00e9fa] transition-[width] duration-1000" style={{ width: `${progress * 100}%` }} />
          </div>
          <ol className="grid gap-4 md:grid-cols-4 md:gap-6">
            {ROADMAP.map((r, i) => {
              const st = statuses[i];
              return (
                <li key={r.q} className="relative md:pt-10">
                  <span
                    className={cn(
                      "absolute left-0 top-0 hidden size-[15px] rounded-full border-2 md:block",
                      st === "done" && "border-[#00e9fa] bg-[#00e9fa]",
                      st === "now" && "border-[#00e9fa] bg-[#0a0a0b]",
                      st === "next" && "border-[var(--rule)] bg-[#0a0a0b]",
                    )}
                  >
                    {st === "now" && <span className="absolute inset-0 animate-ping-slow rounded-full bg-[#00e9fa]" />}
                  </span>
                  <div className={cn("h-full rounded-[1.25rem] border p-6", st === "now" ? "border-[#00e9fa]/50 bg-[#00e9fa]/[0.06]" : "border-[var(--rule)]")}>
                    <div className="flex items-center justify-between font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em]">
                      <span>{r.q}</span>
                      <span className={st === "now" ? "text-[#00e9fa]" : "text-[var(--ink-soft)]"}>
                        {st === "done" ? "✓ " : ""}
                        {Q_LABEL[st]}
                      </span>
                    </div>
                    <p className="mt-6 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{r.game}</p>
                    <p className="mt-1 text-xl font-medium leading-snug tracking-tight">{r.title}</p>
                    <p className="mt-2 text-sm text-[var(--ink-soft)]">{r.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-20 md:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="text-[clamp(1.5rem,1.1rem_+_1.4vw,2.4rem)] font-medium tracking-[-0.035em]">
              Próximos eventos. <span className="text-[var(--ink-soft)]">Ven a jugar con nosotros.</span>
            </p>
            <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{EVENTS.length} eventos · próximos 12 meses</span>
          </div>
          <ul className="mt-8 border-t border-[var(--rule)]">
            {EVENTS.map((ev) => {
              const d = dateParts(ev.start);
              const es = eventStatus(ev);
              return (
                <li
                  key={ev.id}
                  className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-5 gap-y-4 border-b border-[var(--rule)] py-6 md:grid-cols-[6rem_1.1fr_1.6fr_auto] md:gap-8"
                >
                  <div className="text-center">
                    <p className="text-[clamp(2rem,1.6rem_+_1vw,2.8rem)] font-medium leading-none tracking-[-0.04em]">{d.day}</p>
                    <p className="mt-1 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{d.month}</p>
                  </div>
                  <div>
                    <p className="text-xl font-medium tracking-tight transition-colors duration-300 group-hover:text-[#00e9fa]">{ev.name}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--ink-soft)]">
                      <Icon.pin className="size-3.5" />
                      {ev.city}
                    </p>
                  </div>
                  <p className="col-span-2 text-[var(--ink-soft)] md:col-span-1">{ev.desc}</p>
                  <div className="col-span-2 flex items-center gap-3 md:col-span-1 md:justify-end">
                    {es === "past" ? (
                      <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Finalizado</span>
                    ) : (
                      <>
                        {es === "live" && (
                          <span className="flex items-center gap-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#00e9fa]">
                            <LiveDot color="bg-[#00e9fa]" /> Ahora
                          </span>
                        )}
                        <button
                          onClick={() => {
                            sfx("click");
                            downloadIcs(ev);
                          }}
                          className="flex items-center gap-2 rounded-full border border-[var(--rule)] px-4 py-2.5 text-sm transition-colors hover:border-[#00e9fa] hover:text-[#00e9fa]">
                          <Icon.calendar /> Añadir al calendario
                        </button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
