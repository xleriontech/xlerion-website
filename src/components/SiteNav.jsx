import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import SectionLoader from './SectionLoader';
import { scrollToTarget } from '../lib/scroll';
import { cn, pad } from './BrandUI';

const NAV_ITEMS = [
  { id: 'home', key: 'nav_home', scrollTo: 'home', icon: 'home' },
  { id: 'soluciones', key: 'nav_soluciones', scrollTo: 'soluciones', icon: 'apps' },
  { id: 'tecnologia', key: 'nav_tecnologia', scrollTo: 'arquitectura', icon: 'cpu' },
  { id: 'impacto', key: 'nav_impacto', scrollTo: 'impacto', icon: 'chart' },
  { id: 'fundador', key: 'nav_fundador', scrollTo: 'liderazgo', icon: 'user' },
  { id: 'contacto', key: 'nav_contacto', scrollTo: 'contacto', icon: 'mail' },
];

const NAV_PAGES = [{ to: '/cards/', key: 'nav_tarjetas', icon: 'card' }];

function Icon({ name, className = '' }) {
  const p = { className, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'home') return <svg {...p}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>;
  if (name === 'apps') return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
  if (name === 'cpu') return <svg {...p}><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>;
  if (name === 'chart') return <svg {...p}><path d="M4 20h16"/><path d="M7 16V9"/><path d="M12 16V5"/><path d="M17 16v-7"/></svg>;
  if (name === 'user') return <svg {...p}><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>;
  if (name === 'mail') return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
  if (name === 'card') return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>;
  if (name === 'start') return <svg {...p} width={18} height={18}><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" fill="currentColor" stroke="none"/></svg>;
  return null;
}

export default function SiteNav({ onNavReady, variant = 'full', onLogoClick }) {
  const [startOpen, setStartOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [active, setActive] = useState('home');
  const [clock, setClock] = useState('');
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setClock(d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }));
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.scrollTo);
    const onScroll = () => {
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.45 && r.bottom >= window.innerHeight * 0.25) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setStartOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navTo = useCallback((id) => {
    setStartOpen(false);
    setShowLoader(true);
    const doScroll = () => {
      const el = document.getElementById(id);
      if (el) scrollToTarget(el, { offset: -24 });
    };
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(doScroll, 120);
    } else {
      doScroll();
    }
  }, [navigate]);

  const handleLoaderComplete = useCallback(() => setShowLoader(false), []);
  useEffect(() => { if (typeof onNavReady === 'function') onNavReady(navTo); }, [onNavReady, navTo]);

  const go = (id) => {
    const wasOpen = startOpen;
    setStartOpen(false);
    window.setTimeout(() => navTo(id), wasOpen ? 120 : 0);
  };

  const allItems = [...NAV_ITEMS.map((i) => ({ ...i, type: 'scroll', label: t(i.key) })), ...NAV_PAGES.map((p) => ({ ...p, type: 'page', label: t(p.key) }))];

  return (
    <>
      {showLoader && <SectionLoader onComplete={handleLoaderComplete} />}
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#00e9fa] focus:px-4 focus:py-2 focus:text-[#0c0c0e]">
        {lang === 'en' ? 'Skip to content' : 'Saltar al contenido'}
      </a>

      {/* Start menu */}
      {variant === 'full' && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'Start menu' : 'Menú de inicio'}
          className={cn(
            'fixed left-3 bottom-[72px] z-[65] w-[min(420px,calc(100vw-24px))] origin-bottom-left transition-all duration-300',
            startOpen ? 'translate-y-0 opacity-100 scale-100' : 'pointer-events-none translate-y-4 opacity-0 scale-[0.98]'
          )}
        >
          <div className="rounded-2xl border border-white/15 bg-[#101317]/95 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
            <div className="px-4 py-4 border-b border-white/10 bg-[linear-gradient(135deg,rgba(0,233,250,0.10),rgba(124,58,237,0.10))]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00e9fa]/15 border border-[#00e9fa]/30 flex items-center justify-center">
                  <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="h-6 w-auto" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">Xlerion OS</p>
                  <p className="text-white/55 text-[11px]">{lang === 'en' ? 'Software, AI and 3D for business' : 'Software, IA y 3D para empresas'}</p>
                </div>
              </div>
            </div>
            <div className="p-2">
              <p className="px-3 pt-2 pb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">{lang === 'en' ? 'Programs' : 'Programas'}</p>
              <ul className="space-y-1">
                {allItems.map((n, i) => (
                  <li key={n.key || n.to}>
                    {n.type === 'page' ? (
                      <a href={n.to} onClick={() => setStartOpen(false)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/85 hover:bg-white/[0.07] hover:text-[#00e9fa] transition-colors">
                        <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#00e9fa]"><Icon name={n.icon} /></span>
                        <span className="flex-1">{n.label}</span>
                        <span className="font-mono text-[10px] text-white/30">{pad(i + 1)}</span>
                      </a>
                    ) : (
                      <button onClick={() => go(n.scrollTo)} className={cn('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors', active === n.scrollTo ? 'bg-[#00e9fa]/10 text-[#00e9fa]' : 'text-white/85 hover:bg-white/[0.07] hover:text-[#00e9fa]')}>
                        <span className={cn('w-8 h-8 rounded-lg border flex items-center justify-center', active === n.scrollTo ? 'bg-[#00e9fa]/15 border-[#00e9fa]/30 text-[#00e9fa]' : 'bg-white/[0.05] border-white/10 text-[#00e9fa]')}><Icon name={n.icon} /></span>
                        <span className="flex-1">{n.label}</span>
                        <span className="font-mono text-[10px] text-white/30">{pad(i + 1)}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between gap-3">
              <p className="text-[11px] text-white/40">Bogotá, Colombia</p>
              <button onClick={() => go('contacto')} className="inline-flex h-9 items-center justify-center rounded-lg bg-[#00e9fa] px-4 text-xs font-semibold text-[#0c0c0e] hover:bg-white transition-colors">
                {t('nav_poc')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <header className="fixed inset-x-0 bottom-0 z-[60]">
        <div className="mx-auto max-w-[100rem] px-2 pb-2">
          <div className="h-14 rounded-2xl border border-white/15 bg-[#101317]/90 backdrop-blur-xl shadow-2xl shadow-black/40 flex items-center gap-2 px-2">
            <button
              onClick={() => {
                if (variant === 'logo-only') { if (typeof onLogoClick === 'function') onLogoClick(); return; }
                setStartOpen((o) => !o);
              }}
              aria-expanded={startOpen}
              aria-controls="site-menu"
              className={cn('flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors shrink-0', startOpen ? 'bg-[#00e9fa]/15 text-[#00e9fa]' : 'text-white hover:bg-white/[0.07]')}
              aria-label={lang === 'en' ? 'Start' : 'Inicio'}
            >
              <span className="w-7 h-7 rounded-lg bg-[linear-gradient(135deg,#00e9fa,#4f8cff)] flex items-center justify-center text-[#071013]">
                <Icon name="start" className="text-[#071013]" />
              </span>
              <span className="hidden sm:inline">Xlerion</span>
            </button>

            <div className="w-px h-7 bg-white/10 mx-1 hidden md:block" />

            {variant === 'full' && (
              <nav className="hidden md:flex items-center gap-1 flex-1 min-w-0 overflow-x-auto" aria-label="Principal">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    data-transition="nav"
                    onClick={() => go(item.scrollTo)}
                    title={t(item.key)}
                    className={cn(
                      'flex h-10 items-center gap-2 rounded-xl px-3 text-[13px] transition-all whitespace-nowrap border',
                      active === item.scrollTo
                        ? 'bg-white/[0.08] border-white/15 text-white shadow-[inset_0_-2px_0_#00e9fa]'
                        : 'border-transparent text-white/70 hover:bg-white/[0.06] hover:text-white'
                    )}
                  >
                    <span className={cn('text-[#00e9fa]', active === item.scrollTo ? 'opacity-100' : 'opacity-75')}><Icon name={item.icon} /></span>
                    <span className="hidden lg:inline">{t(item.key)}</span>
                  </button>
                ))}
              </nav>
            )}

            <div className="ml-auto flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.03] px-1 py-1">
                <button onClick={() => setLang('es')} className={cn('text-[10px] tracking-[0.1em] px-2 py-1 rounded-md transition-all duration-200 font-mono', lang === 'es' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>ES</button>
                <button onClick={() => setLang('en')} className={cn('text-[10px] tracking-[0.1em] px-2 py-1 rounded-md transition-all duration-200 font-mono', lang === 'en' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>EN</button>
              </div>
              <div className="hidden md:flex flex-col items-end justify-center rounded-lg border border-white/10 bg-white/[0.03] px-3 h-10 min-w-[76px]">
                <span className="text-[12px] text-white/85 leading-none">{clock}</span>
                <span className="text-[9px] text-white/40 leading-none mt-1">BOG</span>
              </div>
              <button onClick={() => go('contacto')} className="md:hidden h-10 items-center gap-2 rounded-xl bg-[#00e9fa] px-3 text-xs font-semibold text-[#0c0c0e] inline-flex">
                {lang === 'en' ? 'Contact' : 'Contacto'}
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* spacer for fixed taskbar */}
      <div aria-hidden="true" className="h-20" />
    </>
  );
}

