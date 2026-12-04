import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import SectionLoader from './SectionLoader';
import { scrollToTarget } from '../lib/scroll';
import { cn, RollText, pad } from './BrandUI';

const NAV_ITEMS = [
  { id: 'home', key: 'nav_home', scrollTo: 'home' },
  { id: 'soluciones', key: 'nav_soluciones', scrollTo: 'soluciones' },
  { id: 'tecnologia', key: 'nav_tecnologia', scrollTo: 'arquitectura' },
  { id: 'impacto', key: 'nav_impacto', scrollTo: 'impacto' },
  { id: 'fundador', key: 'nav_fundador', scrollTo: 'liderazgo' },
  { id: 'contacto', key: 'nav_contacto', scrollTo: 'contacto' },
];

const NAV_PAGES = [{ to: '/cards/', key: 'nav_tarjetas' }];

export default function SiteNav({ onNavReady, variant = 'full', onLogoClick }) {
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - last;
        if (Math.abs(delta) > 8) {
          setHidden(delta > 0 && y > 320 && !mobileMenuOpen);
          last = y;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navTo = useCallback((id) => {
    setMobileMenuOpen(false);
    setShowLoader(true);
    const doScroll = () => {
      const el = document.getElementById(id);
      if (el) scrollToTarget(el, { offset: -96 });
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
    const wasOpen = mobileMenuOpen;
    setMobileMenuOpen(false);
    window.setTimeout(() => navTo(id), wasOpen ? 260 : 0);
  };

  return (
    <>
      {showLoader && <SectionLoader onComplete={handleLoaderComplete} />}
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#00e9fa] focus:px-4 focus:py-2 focus:text-[#0c0c0e]">
        {lang === 'en' ? 'Skip to content' : 'Saltar al contenido'}
      </a>

      <header className={cn(
        'fixed inset-x-3 top-3 z-[60] mx-auto max-w-7xl transition-[transform,opacity] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] md:top-4',
        hidden ? '-translate-y-[160%] opacity-0' : 'translate-y-0 opacity-100'
      )}>
        <div className="glass flex h-14 items-center justify-between rounded-full pl-4 pr-1.5 md:pl-5">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="XLERION, inicio"
            onClick={(e) => {
              if (variant === 'logo-only') {
                e.preventDefault();
                if (typeof onLogoClick === 'function') onLogoClick();
              } else {
                setMobileMenuOpen(false);
                if (window.location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="h-8 w-auto object-contain transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
            <span className="font-sans text-[15px] font-bold tracking-[0.22em] text-white uppercase">Xlerion</span>
          </Link>

          {variant === 'full' && (
            <>
              <nav className="hidden items-center gap-5 2xl:gap-7 xl:flex" aria-label="Principal">
                {NAV_ITEMS.map((item) => (
                  <button key={item.id} data-transition="nav" onClick={() => go(item.scrollTo)} className="group text-[13px] text-white/65 transition-colors hover:text-white whitespace-nowrap">
                    <RollText hoverClass="text-[#00e9fa]">{t(item.key)}</RollText>
                  </button>
                ))}
                {NAV_PAGES.map((page) => (
                  <a key={page.to} href={page.to} className="group text-[13px] text-white/65 transition-colors hover:text-white whitespace-nowrap" onClick={() => setMobileMenuOpen(false)}>
                    <RollText hoverClass="text-[#00e9fa]">{t(page.key)}</RollText>
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-1.5">
                <div className="hidden md:flex items-center gap-0.5 mr-1">
                  <button onClick={() => setLang('es')} className={cn('text-[10px] tracking-[0.2em] px-2 py-1 rounded-md transition-all duration-200 font-mono', lang === 'es' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>ES</button>
                  <span className="text-white/20 text-[10px]">/</span>
                  <button onClick={() => setLang('en')} className={cn('text-[10px] tracking-[0.2em] px-2 py-1 rounded-md transition-all duration-200 font-mono', lang === 'en' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>EN</button>
                </div>
                <button onClick={() => go('contacto')} className="hidden h-11 items-center gap-2 rounded-full bg-[#00e9fa] px-4 text-sm font-medium text-[#0c0c0e] transition-colors hover:bg-white sm:flex">
                  {t('nav_poc')}
                </button>
                <button
                  onClick={() => setMobileMenuOpen((o) => !o)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="site-menu"
                  className="flex h-11 items-center gap-3 rounded-full pl-3 pr-1.5 text-sm text-white/80 transition-colors hover:text-white"
                >
                  <span className="hidden sm:inline">{mobileMenuOpen ? (lang === 'en' ? 'Close' : 'Cerrar') : (lang === 'en' ? 'Menu' : 'Menú')}</span>
                  <span className="relative flex size-8 items-center justify-center rounded-full bg-white/10">
                    <span className={cn('absolute h-px w-3.5 bg-current transition-transform duration-300', mobileMenuOpen ? 'rotate-45' : '-translate-y-[3px]')} />
                    <span className={cn('absolute h-px w-3.5 bg-current transition-transform duration-300', mobileMenuOpen ? '-rotate-45' : 'translate-y-[3px]')} />
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {variant === 'full' && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'Main navigation' : 'Navegación principal'}
          className={cn(
            'surface-void fixed inset-0 z-[55] overflow-y-auto bg-[var(--canvas)] transition-[clip-path] duration-700 [transition-timing-function:cubic-bezier(0.65,0,0.35,1)]',
            mobileMenuOpen ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'
          )}
        >
          <div className="dots absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="shell relative grid min-h-full grid-cols-12 grid-rows-[1fr_auto] gap-x-6 gap-y-8 pb-8 pt-24 md:pt-28">
            <nav className="col-span-12 flex flex-col justify-center lg:col-span-8" aria-label="Secciones">
              <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1">
                {[...NAV_ITEMS.map((i) => ({ ...i, type: 'scroll', label: t(i.key) })), ...NAV_PAGES.map((p) => ({ ...p, type: 'page', label: t(p.key) }))].map((n, i) => (
                  <li key={n.key || n.to} className={cn('transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]', mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0')} style={{ transitionDelay: mobileMenuOpen ? `${140 + i * 35}ms` : '0ms' }}>
                    {n.type === 'page' ? (
                      <a href={n.to} onClick={() => setMobileMenuOpen(false)} className="group flex w-full items-baseline gap-4 py-1 text-left">
                        <span className="w-7 font-mono text-[11px] text-white/45">{pad(i + 1)}</span>
                        <span className="text-[clamp(2rem,1.2rem+3.2vw,5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white/85 transition-colors duration-300 group-hover:text-[#00e9fa]">{n.label}</span>
                      </a>
                    ) : (
                      <button onClick={() => go(n.scrollTo)} className="group flex w-full items-baseline gap-4 py-1 text-left">
                        <span className="w-7 font-mono text-[11px] text-white/45">{pad(i + 1)}</span>
                        <span className="text-[clamp(2rem,1.2rem+3.2vw,5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white/85 transition-colors duration-300 group-hover:text-[#00e9fa]">{n.label}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-12 flex flex-col justify-end gap-8 lg:col-span-4 lg:items-end lg:pb-4">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <button onClick={() => setLang('es')} className={cn('transition-colors', lang === 'es' ? 'text-[#00e9fa]' : 'text-white/45 hover:text-white')}>ES</button>
                <span className="text-white/20">/</span>
                <button onClick={() => setLang('en')} className={cn('transition-colors', lang === 'en' ? 'text-[#00e9fa]' : 'text-white/45 hover:text-white')}>EN</button>
              </div>
              <button onClick={() => go('contacto')} className="inline-flex h-12 items-center justify-center rounded-full bg-[#00e9fa] px-7 text-sm font-semibold text-[#0c0c0e] transition-colors hover:bg-white w-fit">
                {t('nav_poc')}
              </button>
              <p className="max-w-sm text-sm text-white/45 lg:text-right">
                {lang === 'en' ? 'DeepTech architectures, 3D digital twins, IoT and industrial software.' : 'Arquitecturas DeepTech, gemelos digitales 3D, IoT y software industrial.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
