import {useEffect, useRef, useState } from "react";
import {useGame } from '../context/GameContext';
import {CONTACT_EMAILS, CONTACT_TOPICS, OFFICES } from '../data/content';
import {useLocalTime } from '../lib/hooks';
import {Button, Em, Icon, Overline, SectionTitle } from '../components/ui';
import {cn } from '../utils/cn';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2 }$/;

function Newsletter() {const { unlock, sfx } = useGame();
  const [email, setEmail] = useState("");
  const [platforms, setPlatforms] = useState(["PC"]);
  const [age, setAge] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const toggle = (p) => setPlatforms((ps) => (ps.includes(p) ? ps.filter((x) => x !== p) : [...ps, p]));
  const submit = (e) => {e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setError("Introduce un email válido.");
    if (!platforms.length) return setError("Elige al menos una plataforma.");
    if (!age) return setError("Debes confirmar que tienes 16 años o más.");
    setError(null);
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setDone(true);
      unlock("subscriber");
      sfx("coin");
    }, 900);
  };

  return (
    <div className="surface-volt relative overflow-hidden rounded-[1.75rem] bg-[var(--canvas)] p-7 md:p-12">
      <div className="dots absolute inset-0" aria-hidden="true" />
      <div className="relative grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Boletín · Beta cerrada</p>
          <p className="mt-4 text-[clamp(2rem,1.3rem_+_2.6vw,4rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            Sé de los primeros en caer.
            <br />
            <span className="text-[var(--ink-soft)]">
              Beta cerrada de <Em>TOTAL DARKNESS</Em>.
            </span>
          </p>
          <p className="mt-5 max-w-md text-[var(--ink-soft)]">Más de 410.000 jugadores ya están dentro. Un email al mes, sin spam, y acceso prioritario a betas y eventos.</p>
        </div>
        <div className="lg:col-span-6">
          {done ? (
            <div className="flex h-full flex-col justify-center rounded-[1.25rem] bg-[#0c0c0e] p-8 text-[#f1f0ea]" role="status">
              <span className="grid size-12 place-items-center rounded-full bg-[#00e9fa] text-[#0c0c0e]">
                <Icon.check className="size-6" />
              </span>
              <p className="mt-5 text-2xl font-semibold tracking-tight">Señal recibida.</p>
              <p className="mt-2 text-white/65">
                Te hemos enviado un email de confirmación a <span className="text-[#00e9fa]">{email}</span>. Revisa la carpeta de spam por si acaso.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <label className="sr-only" htmlFor="nl-email">
                  Email
                </label>
                <input
                  id="nl-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  autoComplete="email"
                  className="h-14 flex-1 rounded-full border border-[#0c0c0e]/20 bg-white/60 px-6 text-[#0c0c0e] outline-none placeholder:text-[#0c0c0e]/40 focus:border-[#0c0c0e]"
                />
                <button type="submit" disabled={loading} className="h-14 rounded-full bg-[#0c0c0e] px-7 font-medium text-[#00e9fa] transition-colors hover:bg-black disabled:opacity-60">
                  {loading ? "Enviando…" : "Unirme a la beta"}
                </button>
              </div>
              <fieldset>
                <legend className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Juego en</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["PC", "PlayStation", "Xbox", "Switch"].map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => toggle(p)}
                      aria-pressed={platforms.includes(p)}
                      className={cn("rounded-full border px-4 py-2 text-sm transition-colors", platforms.includes(p) ? "border-[#0c0c0e] bg-[#0c0c0e] text-[#00e9fa]" : "border-[#0c0c0e]/25 hover:border-[#0c0c0e]/60")}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} className="mt-0.5 size-4 accent-[#0c0c0e]" />
                <span className="text-[var(--ink-soft)]">Tengo 16 años o más y acepto recibir el boletín. Puedo darme de baja cuando quiera.</span>
              </label>
              {error && (
                <p className="text-sm font-medium text-[#a8200d]" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({label, error, children, hint }) {return (
    <label className="block">
      <span className="flex items-center justify-between font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">
        {label}
        {hint && <span className="normal-case tracking-normal opacity-70">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-[#ff5a36]">{error}</span>}
    </label>
  );
}

const inputCls = (err) =>
  cn(
    "mt-2 w-full rounded-2xl border bg-white/[0.03] px-4 py-3.5 text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-soft)]/60 focus:border-[#00e9fa]",
    err ? "border-ember" : "border-[var(--rule)]",
  );

function ContactForm() {const [topic, setTopic] = useState("negocios");
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "", consent: false, bot: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [ticket, setTicket] = useState("");
  const messageRef = useRef(null);
  const {sfx } = useGame();

  useEffect(() => {const on = (e) => {
      const t = e.detail;
      if (CONTACT_TOPICS.some((x) => x.id === t)) setTopic(t);
      setStatus("idle");
      window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 900);
    };
    window.addEventListener("xlr:contact", on);
    return () => window.removeEventListener("xlr:contact", on);
  }, []);

  const set = (k, v) => {setForm((f) => ({ ...f, [k]: v }));
    if (errors[k])
      setErrors((prev) => {const next = { ...prev };
        delete next[k];
        return next;
      });
  };

  const validate = () => {const e = {};
    if (form.name.trim().length < 2) e.name = "Dinos tu nombre (mínimo 2 caracteres).";
    if (!EMAIL_RE.test(form.email.trim())) e.email = "Introduce un email válido.";
    if (form.message.trim().length < 20) e.message = "Cuéntanos un poco más (mínimo 20 caracteres).";
    if (!form.consent) e.consent = "Necesitamos tu consentimiento para responderte.";
    return e;
  };

  const submit = async (ev) => {ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      sfx("deny");
      return;
    }
    if (form.bot) { setStatus("sent"); setTicket("XLR-00000"); return; }
    setStatus("sending");
    try {
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          message: form.message + '\n\nTema: ' + topic,
          interest: topic,
          source: 'game-studio',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'No se pudo enviar');
      setTicket(data.ticketId || `XLR-${Math.floor(10000 + Math.random() * 89999)}`);
      setStatus("sent");
      sfx("coin");
    } catch (err) {
      setStatus("idle");
      setErrors({ message: err?.message || 'No se pudo enviar. Intenta de nuevo.' });
      sfx("deny");
    }
  };

  if (status === "sent")
    return (
      <div className="flex h-full min-h-[420px] flex-col justify-center rounded-[1.5rem] border border-[#00e9fa]/40 bg-[#00e9fa]/[0.05] p-8 md:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-[#00e9fa] text-[#0c0c0e]">
          <Icon.check className="size-6" />
        </span>
        <p className="mt-6 text-3xl font-medium tracking-[-0.04em]">Mensaje enviado.</p>
        <p className="mt-3 max-w-md text-[var(--ink-soft)]">
          Gracias, {form.name.split(" ")[0]}. Tu número de seguimiento es <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[#00e9fa]">#{ticket}</span>. Te responderemos en menos de 48
          horas en {form.email}.
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setForm({ name: "", email: "", company: "", message: "", consent: false, bot: "" });
          }}
          className="mt-8 self-start rounded-full border border-[var(--rule)] px-5 py-3 text-sm transition-colors hover:border-[#00e9fa] hover:text-[#00e9fa]">
          Enviar otro mensaje
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="rounded-[1.5rem] border border-[var(--rule)] bg-[var(--panel)] p-6 md:p-10">
      <fieldset>
        <legend className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">¿De qué quieres hablar?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((t) => (
            <button
              type="button"
              key={t.id}
              onClick={() => setTopic(t.id)}
              aria-pressed={topic === t.id}
              className={cn("rounded-full border px-4 py-2 text-sm transition-colors", topic === t.id ? "border-[#00e9fa] bg-[#00e9fa] text-[#0c0c0e]" : "border-[var(--rule)] text-[var(--ink-soft)] hover:border-[var(--ink)] hover:text-[var(--ink)]")}
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" error={errors.name}>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Vael Cartógrafa" className={inputCls(errors.name)} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="tu@email.com" className={inputCls(errors.email)} />
        </Field>
        <Field label="Empresa o medio" hint="Opcional">
          <input value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" placeholder="—" className={inputCls()} />
        </Field>
        <div className="hidden" aria-hidden="true">
          <label>
            No rellenar
            <input tabIndex={-1} autoComplete="off" value={form.bot} onChange={(e) => set("bot", e.target.value)} />
          </label>
        </div>
        <div className="sm:col-span-2">
          <Field label="Mensaje" error={errors.message} hint={`${form.message.trim().length} / 20 mín.`}>
            <textarea
              ref={messageRef}
              rows={5}
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder={topic === "publishing" ? "Háblanos de tu juego, tu equipo y en qué punto estáis…" : "Cuéntanos en qué podemos ayudarte…"}
              className={cn(inputCls(errors.message), "resize-none")}
            />
          </Field>
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm">
        <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 size-4 accent-[#00e9fa]" />
        <span className="text-[var(--ink-soft)]">Acepto que XLERION use estos datos solo para responder a mi mensaje, según su política de privacidad.</span>
      </label>
      {errors.consent && <p className="mt-1.5 text-sm text-[#ff5a36]">{errors.consent}</p>}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Respuesta media: 19 h</p>
        <Button type="submit" label={status === "sending" ? "Enviando…" : "Enviar mensaje"} caption="Sin compromiso" disabled={status === "sending"} />
      </div>
    </form>
  );
}

function OfficeTime({city, tz }) {const t = useLocalTime(tz);
  return (
    <div className="rounded-2xl border border-[var(--rule)] p-4">
      <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{city}</p>
      <p className="mt-1 text-2xl font-medium tabular-nums tracking-tight">{t}</p>
    </div>
  );
}

export function Contact() {return (
    <section id="contacto" data-section="contacto" className="surface-void relative bg-[var(--canvas)]">
      <div className="shell py-24 md:py-36">
        <Newsletter />
        <div className="mt-20 grid gap-14 md:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Overline index="16">Contacto</Overline>
            <SectionTitle className="mt-8" lead="Hablemos." soft="Respondemos en 48 horas." />
            <ul className="mt-10 border-t border-[var(--rule)]">
              {CONTACT_EMAILS.map((c) => (
                <li key={c.email} className="border-b border-[var(--rule)]">
                  <a href={`mailto:${c.email}`} className="group flex items-center justify-between gap-4 py-4">
                    <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{c.label}</span>
                    <span className="flex items-center gap-2 transition-colors group-hover:text-[#00e9fa]">
                      {c.email}
                      <Icon.arrowUpRight className="opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {OFFICES.map((o) => (
                <OfficeTime key={o.city} city={o.city} tz={o.tz} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
