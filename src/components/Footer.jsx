import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Linkedin, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RollText } from './BrandUI';

export default function Footer({ navTo }) {
  const { lang, t } = useLanguage();
  const go = (id) => { if (navTo) navTo(id); };

  const cols = [
    {
      title: lang === 'en' ? 'Navigation' : 'Navegación',
      links: [
        { label: t('footer_access_home'), action: () => go('home') },
        { label: t('footer_access_soluciones'), action: () => go('soluciones') },
        { label: t('footer_access_tecnologia'), action: () => go('arquitectura') },
        { label: t('footer_access_impacto'), action: () => go('impacto') },
        { label: t('footer_access_fundador'), action: () => go('liderazgo') },
        { label: t('footer_access_contacto'), action: () => go('contacto') },
      ],
    },
    {
      title: lang === 'en' ? 'Company' : 'Empresa',
      links: [
        { label: lang === 'es' ? 'Información corporativa' : 'Corporate information', to: '/corporativo' },
        { label: lang === 'es' ? 'Manual de funciones' : 'Functions manual', to: '/legal/manual-de-funciones' },
        { label: lang === 'es' ? 'Manual de imagen' : 'Brand manual', href: '/manual-de-imagen.html' },
        { label: lang === 'es' ? 'Creador de contenido' : 'Content creator', href: '/xlerion-content-creator.html' },
      ],
    },
    {
      title: lang === 'en' ? 'Legal' : 'Legal',
      links: [
        { label: t('footer_legal_privacy'), href: '/legal/privacidad' },
        { label: t('footer_legal_terms'), href: '/legal/terminos' },
        { label: lang === 'es' ? 'Contratos' : 'Contracts', href: '/legal/contratos' },
        { label: lang === 'es' ? 'Centro Legal' : 'Legal Center', to: '/legal' },
      ],
    },
  ];

  const LinkItem = ({ l }) => {
    const cls = "group text-left text-[15px] text-white/70 transition-colors hover:text-white";
    const inner = <RollText hoverClass="text-[#00e9fa]">{l.label}</RollText>;
    if (l.to) return <Link to={l.to} className={cls}>{inner}</Link>;
    if (l.href) return <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined} className={cls}>{inner}</a>;
    return <button onClick={l.action} className={cls}>{inner}</button>;
  };

  return (
    <footer className="surface-void relative overflow-hidden border-t border-[var(--rule)] bg-[var(--canvas)]">
      <div className="shell pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">{lang === 'en' ? 'Back to top' : 'Volver arriba'}</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group mt-4 flex items-center gap-5 text-left text-[clamp(2rem,1.4rem+2vw,3.4rem)] font-medium leading-none tracking-[-0.045em]"
            >
              <span>
                {lang === 'en' ? 'Back to ' : 'Volver a la '}
                <em className="font-serif font-normal italic tracking-[-0.01em] pr-1 text-[#00e9fa]">{lang === 'en' ? 'origin' : 'ignición'}</em>
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-white/[0.12] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#00e9fa] group-hover:bg-[#00e9fa] group-hover:text-[#0c0c0e]">
                <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5M6 11l6-6 6 6" /></svg>
              </span>
            </button>

            <div className="mt-10 space-y-3 text-sm text-white/60">
              <a href={`mailto:${t('contact_email') || 'contacto@xlerion.com.co'}`} className="flex items-center gap-3 hover:text-[#00e9fa] transition-colors">
                <Mail size={16} className="text-[#00e9fa]" /> contacto@xlerion.com.co
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-[#00e9fa]/70" />
                <span>Bogotá / Nocaima, Cundinamarca, Colombia</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <a href="https://www.linkedin.com/company/xlerion" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-white/[0.12] transition-colors hover:border-[#00e9fa] hover:text-[#00e9fa]"><Linkedin size={16} /></a>
              <a href="https://github.com/xlerion" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-white/[0.12] transition-colors hover:border-[#00e9fa] hover:text-[#00e9fa]"><Github size={16} /></a>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:col-start-6" aria-label={lang === 'en' ? 'Footer' : 'Pie de página'}>
            {cols.map((c) => (
              <div key={c.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => <li key={l.label}><LinkItem l={l} /></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/[0.12] py-8 text-sm text-white/45 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="h-7 w-auto object-contain" />
            <span className="font-sans text-sm font-bold tracking-[0.22em] text-white/80 uppercase">Xlerion</span>
            <span className="text-white/25">·</span>
            <span>{lang === 'es' ? 'DeepTech Industrial' : 'DeepTech Industrial'}</span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em]">
            © {new Date().getFullYear()} Xlerion · NIT 817.201.64 · Cundinamarca, Colombia
          </p>
        </div>
      </div>
    </footer>
  );
}
