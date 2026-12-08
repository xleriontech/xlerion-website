import {useState } from "react";
import {ACHIEVEMENTS, useGame } from '../context/GameContext';
import {SOCIALS } from '../data/content';
import {requestContact, scrollToId } from '../lib/hooks';
import {Em, Icon, LiveDot, Modal, RollText, SocialIcon } from './ui';

const LEGAL = {privacidad: {
    title: "Política de privacidad",
    body: [
      "XLERION Interactive S.L. (Calle de Alcalá 120, 28009 Madrid) es responsable del tratamiento de los datos que nos facilitas a través de esta web.",
      "Solo usamos tu email para enviarte el boletín o responder a tus mensajes, y nunca lo vendemos ni lo cedemos a terceros. Tus logros, récords y preferencias se guardan únicamente en el almacenamiento local de tu navegador.",
      "Puedes ejercer tus derechos de acceso, rectificación, supresión y portabilidad escribiendo a privacy@xlerion.com.co.",
    ] },
  terminos: {title: "Términos de uso",
    body: [
      "El contenido de esta web (textos, imágenes, logotipos y código) es propiedad de XLERION Interactive S.L. o de sus licenciantes.",
      "Puedes compartir capturas y material del kit de prensa con fines informativos o de análisis, citando la fuente.",
      "Los precios, fechas y contenidos mostrados son orientativos y pueden cambiar sin previo aviso.",
    ] },
  accesibilidad: {title: "Accesibilidad",
    body: [
      "Queremos que todo el mundo pueda disfrutar de nuestros juegos y de esta web. Seguimos las pautas WCAG 2.2 de nivel AA.",
      "La web respeta la preferencia de movimiento reducido de tu sistema, se puede recorrer por completo con el teclado y el sonido está desactivado por defecto.",
      "Si encuentras alguna barrera, escríbenos a accessibility@xlerion.com.co y la resolveremos.",
    ] } };

export function Footer() {const { setCabinetOpen, unlocked, sfx } = useGame();
  const [legal, setLegal] = useState(null);
  const [lastLegal, setLastLegal] = useState("privacidad");
  const openLegal = (k) => {sfx("open");
    setLastLegal(k);
    setLegal(k);
  };
  const go = (id) => () => scrollToId(id);

  const cols = [
    {title: "Juegos",
      links: [
        { label: "TOTAL DARKNESS", action: go("aetherfall") },
        {label: "Velocity Rift", action: go("juegos") },
        {label: "Hollow Lantern", action: go("juegos") },
        {label: "Tiny Orbits", action: go("juegos") },
        {label: "Arcade", action: go("arcade") },
      ] },
    {title: "Estudio",
      links: [
        { label: "Sobre nosotros", action: go("estudio") },
        {label: "Tecnología", action: go("tecnologia") },
        {label: "Carreras", action: go("carreras") },
        {label: "Publishing", action: go("publishing") },
        {label: "Prensa", action: go("prensa") },
      ] },
    {title: "Soporte",
      links: [
        { label: "Centro de ayuda", action: () => requestContact("soporte") },
        {label: "Preguntas frecuentes", action: go("faq") },
        {label: "Hoja de ruta", action: go("hoja-de-ruta") },
        {label: "Contacto", action: go("contacto") },
      ] },
    {title: "Legal",
      links: [
        { label: "Privacidad", action: () => openLegal("privacidad") },
        {label: "Cookies", action: () => window.dispatchEvent(new Event("xlr:cookies")) },
        {label: "Términos de uso", action: () => openLegal("terminos") },
        {label: "Accesibilidad", action: () => openLegal("accesibilidad") },
      ] },
  ];

  const count = Object.keys(unlocked).length;
  const doc = LEGAL[legal ?? lastLegal];

  return (
    <footer className="surface-void relative overflow-hidden border-t border-[var(--rule)] bg-[var(--canvas)]">
      <div className="shell pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">Sigue explorando</p>
            <button
              onClick={go("top")}
              className="group mt-4 flex items-center gap-5 text-left text-[clamp(2rem,1.4rem_+_2vw,3.4rem)] font-medium leading-none tracking-[-0.045em]"
            >
              <span>
                Volver a la <Em className="pr-1 text-[#00e9fa]">ignición</Em>
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-[var(--rule)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#00e9fa] group-hover:bg-[#00e9fa] group-hover:text-[#0c0c0e]">
                <Icon.arrowUp />
              </span>
            </button>
            <div className="mt-10 flex flex-wrap gap-2">
              {[...SOCIALS, { id: "discord", name: "Discord", href: "https://discord.com" }].map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.name}
                  className="grid size-11 place-items-center rounded-full border border-[var(--rule)] transition-colors hover:border-[#00e9fa] hover:text-[#00e9fa]">
                  <SocialIcon id={s.id} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7 lg:col-start-6" aria-label="Pie de página">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-soft)]">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <button onClick={l.action} className="group text-left text-[15px] text-[var(--ink)]/80 transition-colors hover:text-[var(--ink)]">
                        <RollText hoverClass="text-[#00e9fa]">{l.label}</RollText>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <button
          onClick={() => setCabinetOpen(true)}
          className="group mt-16 flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--rule)] p-5 text-left transition-colors hover:border-[#00e9fa]/50"
        >
          <span className="flex items-center gap-4">
            <span className="hex grid size-11 place-items-center bg-[#00e9fa] font-['JetBrains_Mono',ui-monospace,monospace] text-sm font-bold text-[#0c0c0e]">
              <Icon.trophy className="size-5" />
            </span>
            <span>
              <span className="block font-medium tracking-tight">
                Llevas {count} de {ACHIEVEMENTS.length} logros.
              </span>
              <span className="block text-sm text-[var(--ink-soft)]">Hay al menos uno secreto. Pista: los clásicos nunca mueren.</span>
            </span>
          </span>
          <span className="flex items-center gap-2 text-sm">
            <RollText hoverClass="text-[#00e9fa]">Abrir vitrina</RollText>
            <Icon.arrow />
          </span>
        </button>
      </div>

      <div className="shell mt-16 select-none md:mt-24" aria-hidden="true">
        <svg viewBox="0 0 1000 206" className="w-full text-[var(--ink)]">
          <text x="0" y="200" textLength="1000" lengthAdjust="spacing" className="fill-current" style={{ fontFamily: '"Inter Tight", sans-serif', fontWeight: 600, fontSize: 270 }}>
            XLERION
          </text>
        </svg>
      </div>

      <div className="shell mt-6 flex flex-col gap-4 border-t border-[var(--rule)] py-6 text-sm text-[var(--ink-soft)] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} XLERION Interactive S.L. · Todas las marcas pertenecen a sus respectivos propietarios.</p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-2">
            <LiveDot /> Todos los servicios operativos
          </span>
          <span className="flex gap-1.5">
            {["PEGI 3", "PEGI 7", "PEGI 12", "PEGI 16"].map((p) => (
              <span key={p} className="rounded border border-[var(--rule)] px-1.5 py-0.5 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px]">
                {p}
              </span>
            ))}
          </span>
        </div>
      </div>

      <Modal open={legal !== null} onClose={() => setLegal(null)} className="max-w-2xl" label={doc.title}>
        <div className="surface-paper rounded-[1.5rem] bg-[var(--canvas)] p-7 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-3xl font-medium tracking-[-0.04em]">{doc.title}</h3>
            <button onClick={() => setLegal(null)} className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--rule)] hover:border-fg" aria-label="Cerrar">
              <Icon.close />
            </button>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed text-[var(--ink-soft)]">
            {doc.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-8 font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">Última actualización: noviembre de 2026</p>
        </div>
      </Modal>
    </footer>
  );
}
