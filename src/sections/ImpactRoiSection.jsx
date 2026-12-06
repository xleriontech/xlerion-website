import React, { useState } from 'react';
import { Calculator, CheckCircle2, Clock, MapPin, ShieldCheck, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import RoiCalculator from '../components/RoiCalculator';
import { scrollToTarget } from '../lib/scroll';

const PROOFS_ES = [
  { icon: CheckCircle2, value: 'Proyectos reales', label: 'En producción y con usuarios', case: 'Casos públicos que puedes ver en vivo', href: '#casos' },
  { icon: MapPin, value: 'Bogotá, Colombia', label: 'Atención en todo el país', case: 'Trabajo remoto y acompañamiento cercano' },
  { icon: Clock, value: '< 24 h hábiles', label: 'Tiempo de respuesta', case: 'Diagnóstico inicial y siguiente paso claro' },
  { icon: ShieldCheck, value: 'Datos protegidos', label: 'Ley 1581 de 2012 (Habeas Data)', case: 'Política de tratamiento de datos visible', href: '/legal/privacidad' },
];

const PROOFS_EN = [
  { icon: CheckCircle2, value: 'Real projects', label: 'Live and used by real people', case: 'Public cases you can see live', href: '#casos' },
  { icon: MapPin, value: 'Bogotá, Colombia', label: 'Serving nationwide', case: 'Remote work and close support' },
  { icon: Clock, value: '< 24 business hours', label: 'Response time', case: 'Initial diagnostic and clear next step' },
  { icon: ShieldCheck, value: 'Data protected', label: 'Law 1581 of 2012 (Habeas Data)', case: 'Visible data processing policy', href: '/legal/privacidad' },
];

export default function ImpactRoiSection() {
  const { lang } = useLanguage();
  const [showCalc, setShowCalc] = useState(false);
  const proofs = lang === 'en' ? PROOFS_EN : PROOFS_ES;

  const t = lang === 'en' ? {
    title: 'Clear reasons to trust us',
    subtitle: 'No inflated numbers: real proof, clear process and direct contact.',
    note: 'Want to estimate impact for your case? Use the calculator as a reference and we’ll review it with you in a free diagnostic.',
    open: 'Open ROI calculator',
    close: 'Hide calculator',
  } : {
    title: 'Razones claras para confiar',
    subtitle: 'Sin números inflados: pruebas reales, proceso claro y contacto directo.',
    note: '¿Quieres estimar el impacto en tu caso? Usa la calculadora como referencia y la revisamos contigo en un diagnóstico gratuito.',
    open: 'Abrir calculadora de ROI',
    close: 'Ocultar calculadora',
  };

  const handleApply = (prefill) => {
    window.__xlerion_poc_prefill = prefill;
    window.dispatchEvent(new CustomEvent('xlerion:poc-prefill', { detail: prefill }));
    const el = document.getElementById('contacto');
    if (el) scrollToTarget(el, { offset: -80 });
  };

  return (
    <section
      id="impacto"
      className="relative py-24 md:py-32 lg:py-36 px-6 md:px-10 lg:px-14 max-w-[90rem] mx-auto overflow-hidden"
    >
      <div data-reveal>
        <SectionHeader title={t.title} subtitle={t.subtitle} />
      </div>

      <div data-reveal className="stagger-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
        {proofs.map((m, index) => {
          const Icon = m.icon;
          const inner = (
            <>
              <div className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center mb-4">
                <Icon size={18} className="text-[#00e9fa]" />
              </div>
              <span className="block text-xl md:text-2xl font-bold text-[#00e9fa] leading-tight">{m.value}</span>
              <span className="block mt-2 text-sm font-semibold text-white">{m.label}</span>
              <span className="block mt-1 text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">{m.case}</span>
            </>
          );
          return (
            <div key={m.label} data-reveal className={`stagger-${index + 1} relative bg-white/[0.02] border border-white/[0.12] rounded-2xl p-6 md:p-8 card-hover`}>
              {inner}
              {m.href && (
                <a href={m.href} className="mt-4 inline-flex items-center gap-1 text-xs text-[#00e9fa] hover:text-white transition-colors">
                  {lang === 'en' ? 'See more' : 'Ver más'} <ExternalLink size={12} />
                </a>
              )}
            </div>
          );
        })}
      </div>

      <div data-reveal className="stagger-2 mt-16 pt-8 border-t border-white/[0.08] space-y-6">
        <div className="bg-[#050507] border border-[#00e9fa]/30 rounded-lg p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-sm text-[#00e9fa] font-mono uppercase tracking-[0.2em] leading-relaxed max-w-4xl">
            {t.note}
          </p>
          <button
            type="button"
            onClick={() => setShowCalc((v) => !v)}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg border border-[#00e9fa]/50 text-[#00e9fa] px-4 py-2.5 text-xs font-mono uppercase tracking-wider hover:bg-[#00e9fa]/10 transition-colors"
          >
            <Calculator size={16} />
            {showCalc ? t.close : t.open}
          </button>
        </div>

        {showCalc && (
          <div data-reveal>
            <RoiCalculator onApply={handleApply} />
          </div>
        )}
      </div>
    </section>
  );
}
