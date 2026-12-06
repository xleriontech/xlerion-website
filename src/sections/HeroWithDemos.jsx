import React, { lazy, Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const HeroScene = lazy(() => import('../components/HeroScene'));
const EASE = [0.16, 1, 0.3, 1];

const HERO_COPY = {
  es: {
    badge: 'Bogotá, Colombia · Software · IA · 3D',
    mintic: 'Inscrita en Banco de Postulación MinTIC (2025, listado público)',
    line1: 'Tecnología clara para',
    line2a: 'operar mejor y',
    line2b: 'decidir con datos.',
    subtitle:
      'En Xlerion (Bogotá, Colombia) creamos sitios web, aplicaciones, automatizaciones con IA y visualización 3D para empresas en Colombia. Te ayudamos a ordenar procesos, presentar mejor tu negocio y tomar decisiones con información clara.',
    ctaPrimary: 'Agendar diagnóstico gratuito (20 min)',
    ctaSecondary: 'Hablar por WhatsApp',
    ctaSecondaryHref: 'https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20agendar%20un%20diagn%C3%B3stico',
    scroll: 'Ver cómo te ayudamos',
    proofs: [
      'Bogotá, Colombia (atención en todo el país)',
      'Proyectos reales en producción (ver casos)',
      'Diagnóstico inicial sin costo · respuesta < 24 h hábiles',
    ],
  },
  en: {
    badge: 'Bogotá, Colombia · Software · AI · 3D',
    mintic: 'Listed in MinTIC Application Bank (2025, public listing)',
    line1: 'Clear technology to',
    line2a: 'run better and',
    line2b: 'decide with data.',
    subtitle:
      'At Xlerion (Bogotá, Colombia) we build websites, custom apps, AI automations, and 3D visualization for businesses in Colombia. We help you organize processes, present your business better, and make decisions with clear information.',
    ctaPrimary: 'Book a free diagnostic (20 min)',
    ctaSecondary: 'Chat on WhatsApp',
    ctaSecondaryHref: 'https://wa.me/573222550163?text=Hi%20Xlerion%2C%20I%20would%20like%20to%20book%20a%20diagnostic',
    scroll: 'See how we can help',
    proofs: [
      'Based in Bogotá, Colombia (serving nationwide)',
      'Real projects in production (see cases)',
      'Free initial diagnostic · reply within 24 business hours',
    ],
  },
};

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '112%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function HeroWithDemos({ onOpenPoC }) {
  const { lang } = useLanguage();
  const c = HERO_COPY[lang] || HERO_COPY.es;
  const sectionRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const bgRef = React.useRef(null);

  const handleExplore = () => {
    const target = document.getElementById('soluciones');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  React.useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
    if (reduceMotion) return undefined;
    const onScroll = () => {
      const el = sectionRef.current;
      const content = contentRef.current;
      const bg = bgRef.current;
      if (!el || !content) return;
      const rect = el.getBoundingClientRect();
      const scrollRange = Math.max(1, rect.height - window.innerHeight);
      const p = Math.max(0, Math.min(1, (-rect.top) / scrollRange));
      // Content scrolls naturally; only a soft fade as it leaves
      content.style.opacity = String(Math.max(0, 1 - p * 0.8));
      if (bg) {
        const inView = rect.bottom > 0 && rect.top < window.innerHeight;
        // Opacity 100% -> 60% from home down to first section; reverse on scroll up.
        // Fade out only when hero is almost fully scrolled away.
        const leave = rect.bottom < window.innerHeight * 0.15
          ? Math.max(0, rect.bottom / (window.innerHeight * 0.15))
          : 1;
        const opacity = Math.max(0, Math.min(1, (1 - p * 0.4) * leave));
        bg.style.opacity = inView ? String(opacity) : '0';
        bg.style.visibility = inView ? 'visible' : 'hidden';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div ref={sectionRef} id="home" className="relative min-h-[320svh]">
      <div ref={bgRef} className="fixed inset-0 z-0 pointer-events-none h-[100svh]">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,transparent_55%,rgba(0,0,0,0.10)_100%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 z-[1] bg-gradient-to-t from-void/25 via-transparent to-transparent" />
      </div>

      <div ref={contentRef} className="relative z-10 flex min-h-[100svh] flex-col justify-between px-6 md:px-10 lg:px-14 pt-28 md:pt-32 pb-20 md:pb-24 max-w-[100rem] mx-auto will-change-transform">
        <motion.div
          className="flex items-center justify-between gap-4 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <span className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-[#00e9fa] animate-pulse-dot" />{c.badge}</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00e9fa]/25 bg-[#00e9fa]/[0.06] px-3 py-1 text-[9px] md:text-[10px] text-[#00e9fa]/90 normal-case tracking-[0.04em] max-w-[16rem] md:max-w-none">{c.mintic}</span>
        </motion.div>

        <div className="flex flex-col gap-8 md:gap-10">
          <div>
            <Reveal delay={0.2}>
              <span className="text-[clamp(3.2rem,11vw,10rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white">
                {c.line1}
              </span>
            </Reveal>
            <Reveal delay={0.32}>
              <span className="text-[clamp(3.2rem,11vw,10rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em]">
                <span className="text-white">{c.line2a}</span>{' '}
                <span className="text-[#00e9fa]">{c.line2b}</span>
              </span>
            </Reveal>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <motion.p
              className="max-w-xl text-base md:text-lg text-gray-400 leading-relaxed"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.65 }}
            >
              {c.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              <button
                type="button"
                onClick={onOpenPoC}
                data-hover
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#00e9fa] text-black font-semibold text-sm tracking-wide hover:bg-white transition-colors duration-300"
              >
                {c.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={c.ctaSecondaryHref}
                target="_blank"
                rel="noreferrer noopener"
                data-hover
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/25 text-white font-semibold text-sm tracking-wide hover:border-[#00e9fa] hover:text-[#00e9fa] transition-colors duration-300"
              >
                {c.ctaSecondary}
              </a>
              <button
                type="button"
                onClick={handleExplore}
                className="hidden md:flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 hover:text-[#00e9fa] transition-colors"
              >
                <span>{c.scroll}</span>
                <span className="block h-12 w-px animate-scroll-line bg-white/50" />
              </button>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="pt-6 border-t border-white/[0.12] flex flex-wrap gap-x-8 gap-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.05 }}
        >
          {(c.proofs || []).map((proof, i) => (
            <span key={proof} className="inline-flex items-center gap-3 text-sm text-gray-400">
              <span className="font-mono text-[10px] text-[#00e9fa]/70">0{i + 1}</span>
              {proof}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
