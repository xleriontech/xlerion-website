import {useMemo, useState } from "react";
import {useGame } from '../context/GameContext';
import {DEPARTMENTS, DEPT_COPY, JOBS, LOCATIONS, OFFICES, PERKS } from '../data/content';
import {copyText, requestContact, useLocalTime } from '../lib/hooks';
import {Button, Chip, Em, Icon, LiveDot, Overline, Reveal, SectionTitle, pad } from '../components/ui';
import {cn } from '../utils/cn';

function OfficeCard({office }) {const time = useLocalTime(office.tz);
  return (
    <div className="rounded-[1.25rem] border border-[var(--rule)] p-6">
      <div className="flex items-center justify-between font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
        <span>{office.role}</span>
        <span className="flex items-center gap-2 text-[var(--ink)]">
          <LiveDot /> {time}
        </span>
      </div>
      <p className="mt-8 text-3xl font-medium tracking-[-0.04em]">{office.city}</p>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">{office.address}</p>
      <p className="mt-6 border-t border-[var(--rule)] pt-4 text-sm text-[var(--ink-soft)]">
        <span className="text-[var(--ink)]">{office.people}</span> personas en el equipo
      </p>
    </div>
  );
}

export function Careers() {const [dept, setDept] = useState("Todos");
  const [loc, setLoc] = useState("Todas");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const [copied, setCopied] = useState(null);
  const { unlock, sfx } = useGame();

  const jobs = useMemo(
    () =>
      JOBS.filter(
        (j) =>
          (dept === "Todos" || j.dept === dept) &&
          (loc === "Todas" || j.location === loc) &&
          (q.trim() === "" || `${j.title} ${j.project} ${j.dept}`.toLowerCase().includes(q.trim().toLowerCase())),
      ),
    [dept, loc, q],
  );

  const toggle = (id) => {const next = open === id ? null : id;
    setOpen(next);
    if (next) {
      unlock("recruit");
      sfx("open");
    } else sfx("close");
  };

  const share = async (j) => {const ok = await copyText(`${window.location.origin}${window.location.pathname}#carreras — ${j.title} (${j.location})`);
    if (ok) {setCopied(j.id);
      window.setTimeout(() => setCopied(null), 1800);
    }
  };

  return (
    <section id="carreras" data-section="carreras" className="surface-void relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline index="13">Carreras</Overline>
            <SectionTitle className="mt-8" lead="Haz el juego de tu vida." soft="Sin perder la tuya." sheen />
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
              Buscamos personas con oficio, curiosidad y ganas de hacer cosas que no se han hecho antes. A cambio: tiempo para vivir y los mejores proyectos de tu
              carrera.
            </p>
            <p className="flex items-center gap-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em]">
              <LiveDot /> {JOBS.length} vacantes · 3 sedes · remoto en 14 países
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-[var(--rule)] bg-rule sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
          {PERKS.map((p, i) => (
            <div key={p.title} className="bg-[var(--canvas)] p-6 md:p-8">
              <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] text-[#00e9fa]">{pad(i + 1)}</span>
              <p className="mt-6 text-xl font-medium tracking-tight">{p.title}</p>
              <p className="mt-2 text-[var(--ink-soft)]">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 md:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="text-[clamp(1.5rem,1.1rem_+_1.4vw,2.4rem)] font-medium tracking-[-0.035em]">
              Vacantes abiertas. <span className="text-[var(--ink-soft)]">Encuentra tu sitio.</span>
            </p>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <label className="relative flex items-center">
                <Icon.search className="pointer-events-none absolute left-4 size-4 text-[var(--ink-soft)]" />
                <span className="sr-only">Buscar vacantes</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Buscar puesto o proyecto…"
                  className="h-12 w-full rounded-full border border-[var(--rule)] bg-transparent pl-11 pr-4 text-sm outline-none placeholder:text-[var(--ink-soft)] focus:border-[#00e9fa] sm:w-72"
                />
              </label>
              <label className="relative">
                <span className="sr-only">Sede</span>
                <select
                  value={loc}
                  onChange={(e) => setLoc(e.target.value)}
                  className="h-12 w-full appearance-none rounded-full border border-[var(--rule)] bg-transparent pl-4 pr-10 text-sm outline-none focus:border-[#00e9fa]"
                >
                  <option value="Todas" className="bg-[#0a0a0b]">
                    Todas las sedes
                  </option>
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l} className="bg-[#0a0a0b]">
                      {l}
                    </option>
                  ))}
                </select>
                <Icon.chevronRight className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 rotate-90 text-[var(--ink-soft)]" />
              </label>
            </div>
          </div>

          <div className="no-scrollbar -mx-[var(--gutter)] mt-6 flex gap-2 overflow-x-auto px-[var(--gutter)] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filtrar por departamento">
            {["Todos", ...DEPARTMENTS].map((d) => (
              <Chip
                key={d}
                active={dept === d}
                className="shrink-0"
                onClick={() => {
                  setDept(d);
                  sfx("click");
                }}
              >
                {d}
                <span className="ml-1.5 opacity-50">{d === "Todos" ? JOBS.length : JOBS.filter((j) => j.dept === d).length}</span>
              </Chip>
            ))}
          </div>

          <p className="mt-8 font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]" aria-live="polite">
            Mostrando {jobs.length} de {JOBS.length} vacantes
          </p>

          <ul className="mt-3 border-t border-[var(--rule)]">
            {jobs.map((j) => {
              const isOpen = open === j.id;
              const copy = DEPT_COPY[j.dept];
              return (
                <li key={j.id} className="border-b border-[var(--rule)]">
                  <button
                    onClick={() => toggle(j.id)}
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[1.6fr_1fr_1fr_auto] md:gap-8"
                  >
                    <div>
                      <p className="text-xl font-medium tracking-tight transition-colors duration-300 group-hover:text-[#00e9fa]">{j.title}</p>
                      <p className="mt-1 text-sm text-[var(--ink-soft)] md:hidden">
                        {j.dept} · {j.location} · {j.mode}
                      </p>
                    </div>
                    <p className="hidden text-[var(--ink-soft)] md:block">
                      {j.dept} <span className="opacity-50">·</span> {j.project}
                    </p>
                    <p className="hidden items-center gap-2 text-[var(--ink-soft)] md:flex">
                      <Icon.pin className="size-3.5" />
                      {j.location} · {j.mode}
                    </p>
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-full border border-[var(--rule)] transition-all duration-500",
                        isOpen ? "rotate-45 border-[#00e9fa] bg-[#00e9fa] text-[#0c0c0e]" : "group-hover:border-fg",
                      )}
                    >
                      <Icon.plus />
                    </span>
                  </button>
                  <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out-expo", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="grid gap-8 pb-8 md:grid-cols-12">
                        <div className="md:col-span-7">
                          <div className="flex flex-wrap gap-2 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.12em]">
                            {[j.level, "Tiempo completo", `Publicada hace ${j.posted} ${j.posted === 1 ? "día" : "días"}`].map((t) => (
                              <span key={t} className="rounded-full border border-[var(--rule)] px-3 py-1.5 text-[var(--ink-soft)]">
                                {t}
                              </span>
                            ))}
                          </div>
                          <p className="mt-5 text-lg leading-relaxed">
                            {copy?.about} Trabajarás en <Em className="text-[#00e9fa]">{j.project}</Em>.
                          </p>
                          <div className="mt-6 grid gap-6 sm:grid-cols-2">
                            <div>
                              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Qué harás</p>
                              <ul className="mt-3 space-y-2 text-sm">
                                {copy?.tasks.map((t) => (
                                  <li key={t} className="flex gap-2">
                                    <span className="text-[#00e9fa]">→</span>
                                    {t}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Qué buscamos</p>
                              <ul className="mt-3 space-y-2 text-sm">
                                {copy?.reqs.map((t) => (
                                  <li key={t} className="flex gap-2">
                                    <span className="text-[#00e9fa]">→</span>
                                    {t}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col justify-end gap-3 md:col-span-4 md:col-start-9">
                          <Button
                            label="Aplicar ahora"
                            caption="Respuesta en 10 días"
                            href={`mailto:careers@xlerion.com.co?subject=${encodeURIComponent(`Candidatura: ${j.title} (${j.location})`)}`}
                            icon={<Icon.mail />}
                          />
                          <button
                            onClick={() => share(j)}
                            className="flex items-center justify-center gap-2 rounded-full border border-[var(--rule)] py-3.5 text-sm transition-colors hover:border-fg"
                          >
                            <Icon.share /> {copied === j.id ? "¡Enlace copiado!" : "Compartir vacante"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
            {jobs.length === 0 && (
              <li className="border-b border-[var(--rule)] py-12 text-center text-[var(--ink-soft)]">
                No hay vacantes con estos filtros.{" "}
                <button
                  onClick={() => {
                    setDept("Todos");
                    setLoc("Todas");
                    setQ("");
                  }}
                  className="text-[var(--ink)] underline underline-offset-4 hover:text-[#00e9fa]">
                  Limpiar filtros
                </button>
              </li>
            )}
          </ul>

          <Reveal className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-dashed border-[var(--rule)] p-7 md:flex-row md:items-center md:p-9">
            <p className="text-[clamp(1.25rem,1rem_+_0.8vw,1.75rem)] font-medium leading-snug tracking-[-0.03em]">
              ¿No ves tu puesto? <span className="text-[var(--ink-soft)]">Envíanos tu candidatura espontánea. Leemos todas.</span>
            </p>
            <Button variant="secondary" label="Candidatura espontánea" href="mailto:careers@xlerion.com.co?subject=Candidatura%20espont%C3%A1nea" icon={<Icon.mail />} />
          </Reveal>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-3">
          {OFFICES.map((o) => (
            <OfficeCard key={o.city} office={o} />
          ))}
        </div>
        <p className="mt-6 text-sm text-[var(--ink-soft)]">
          ¿Dudas sobre el proceso?{" "}
          <button onClick={() => requestContact("otro")} className="text-[var(--ink)] underline underline-offset-4 hover:text-[#00e9fa]">
            Escríbenos
          </button>{" "}
          o consulta la sección de preguntas frecuentes.
        </p>
      </div>
    </section>
  );
}
