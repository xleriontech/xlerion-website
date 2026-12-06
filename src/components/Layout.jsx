import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from './Footer';
import { useLanguage } from '../context/LanguageContext';
import SiteNav from './SiteNav';
import useScrollAnimation from '../hooks/useScrollAnimation';
// Note: randomized reveal hook is intentionally not imported here to avoid
// applying curriculum behavior site-wide. Keep the hook available for
// opt-in use in individual pages/components.

export default function Layout({
    children,
    navVariant = 'full',
    showFooter = true,
    onLogoClick
}) {
    const embedded = typeof window !== 'undefined' && window.self !== window.top;
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [empresaOpen, setEmpresaOpen] = useState(false);
    const [recursosOpen, setRecursosOpen] = useState(false);
    const [herramientasOpen, setHerramientasOpen] = useState(false);
    const [navToFn, setNavToFn] = useState(() => (id) => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    });
    const navigate = useNavigate();
    const { lang, setLang, t } = useLanguage();

    // Scroll al inicio cuando se monta el componente (al cambiar de página)
    useEffect(() => {
        const native = (typeof window !== 'undefined' && window.__XLERION_ORIG_SCROLL_TO) ? window.__XLERION_ORIG_SCROLL_TO : (typeof window !== 'undefined' ? window.scrollTo : null);
        const doScroll = () => {
            if (!native) return;
            try { native(0, 0); } catch (e) { try { native({ top: 0 }); } catch (e2) { } }
        };
        if (typeof window !== 'undefined' && window.__XLERION_BLOCK_SCROLL) {
            // Defer initial scroll if another page is controlling it
            const t = setTimeout(() => doScroll(), 800);
            return () => clearTimeout(t);
        }
        doScroll();
    }, []);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Prevenir scroll cuando el menú móvil está abierto
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    // Global game-studio-style reveal animations for Layout pages
    useScrollAnimation({ enabled: true, selector: '[data-reveal], section' });

    const navTo = (id) => {
        setMobileMenuOpen(false); // Cerrar menú móvil al navegar
        if (window.location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const el = document.getElementById(id);
                if (el) {
                    const native = (window.__XLERION_ORIG_SCROLL_TO) ? window.__XLERION_ORIG_SCROLL_TO : window.scrollTo;
                    const safeScroll = (top, attempt = 0) => {
                        if (window.__XLERION_BLOCK_SCROLL && attempt < 8) {
                            setTimeout(() => safeScroll(top, attempt + 1), 300);
                            return;
                        }
                        try { native({ top, behavior: 'smooth' }); } catch (e) { try { native(0, top); } catch (e2) { } }
                    };
                    safeScroll(el.offsetTop - 80);
                }
            }, 100);
        } else {
            const el = document.getElementById(id);
            if (el) {
                const native = (window.__XLERION_ORIG_SCROLL_TO) ? window.__XLERION_ORIG_SCROLL_TO : window.scrollTo;
                const safeScroll = (top, attempt = 0) => {
                    if (window.__XLERION_BLOCK_SCROLL && attempt < 8) {
                        setTimeout(() => safeScroll(top, attempt + 1), 300);
                        return;
                    }
                    try { native({ top, behavior: 'smooth' }); } catch (e) { try { native(0, top); } catch (e2) { } }
                };
                safeScroll(el.offsetTop - 80);
            }
        }
    };

    // Stable handler to expose navigation function to SiteNav without
    // creating a new callback on every render (prevents render loops).
    const handleNavReady = useCallback((fn) => {
        // Store the provided nav function in state. Wrap in a function so
        // React doesn't treat it as an updater when the value is itself a function.
        setNavToFn(() => fn);
    }, []);

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-[#f3f3ee] flex flex-col surface-void selection:bg-[#00e9fa] selection:text-[#0c0c0e]">
            {!embedded && (
                <div className="sticky top-0 z-50 h-12 bg-[#1b1f23]/96 backdrop-blur-xl border-b border-white/10 flex items-center gap-3 px-3 shadow-lg">
                  <a href="/" className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-white hover:bg-white/[0.07] transition-colors">
                    <span className="w-6 h-6 rounded-md bg-[#0d1114] border border-[#00e9fa]/40 flex items-center justify-center overflow-hidden">
                      <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
                    </span>
                    <span className="text-[13px]">Xlerion OS</span>
                  </a>
                  <div className="flex-1" />
                  <a href="/" className="h-9 px-3 rounded-lg border border-white/10 bg-white/[0.03] text-xs text-white/75 hover:text-[#00e9fa] hover:bg-white/[0.07] flex items-center">Volver al escritorio</a>
                </div>
            )}
            <main id="main" className="flex-1">{children}</main>
            {showFooter && !embedded && <Footer navTo={navToFn} />}
        </div>
    );
}
