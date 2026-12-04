import React, { useState } from 'react';
import { Activity, Brain, Calculator, Clock, Server } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import RoiCalculator from '../components/RoiCalculator';
import { scrollToTarget } from '../lib/scroll';
import { AutoTerms } from '../components/Term';

const METRICS_ES = [
  { icon: Clock, value: '-60%', label: 'Tiempo de toma de decisiones operativas', case: 'Plataforma de gestión municipal' },
  { icon: Brain, value: '-40%', label: 'Tiempo de análisis de datos complejos', case: 'Visualización 3D para estrategias neurocientíficas/industriales' },
  { icon: Server, value: '-80%', label: 'Tiempo de exportación de pipelines 3D', case: 'Automatización propietaria' },
  { icon: Activity, value: '99.9%', label: 'Uptime en ingesta de telemetría', case: 'Arquitectura de persistencia local' },
];

const METRICS_EN = [
  { icon: Clock, value: '-60%', label: 'Operational decision-making time', case: 'Municipal management platform' },
  { icon: Brain, value: '-40%', label: 'Complex data analysis time', case: '3D visualization for neuro-scientific/industrial strategies' },
  { icon: Server, value: '-80%', label: '3D pipeline export time', case: 'Proprietary automation' },
  { icon: Activity, value: '99.9%', label: 'Telemetry ingestion uptime', case: 'Local persistence architecture' },
];

export default function ImpactRoiSection() {
  const { lang } = useLanguage();
  const [showCalc, setShowCalc] = useState(false);
  const metrics = lang === 'en' ? METRICS_EN : METRICS_ES;

  const titles = {
    es: {
      title: 'Resultados Medibles y Servicios de Consultoría',
      subtitle: 'Ofrecemos mediciones auditadas de implementaciones reales, junto con servicios de consultoría de IA y cumplimiento (Ley 1581).',
      note: 'Ofrecemos una calculadora de ROI personalizada para su operación específica durante la fase de PoC, y auditorías de cumplimiento normativo para departamentos legales.',
      open: 'Abrir calculadora de ROI',
      close: 'Ocultar calculadora',
    },
    en: {
      title: 'Measurable Results and Consulting Services',
      subtitle: 'Audited metrics from real implementations, along with AI and compliance consulting services (Law 1581).',
      note: 'We offer a customized ROI calculator for your specific operation during the PoC phase, and norm compliance audits for legal departments.',
      open: 'Open ROI calculator',
      close: 'Hide calculator',
    },
  };

  const t = titles[lang] || titles.es;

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
        {metrics.map((m, index) => {
          const Icon = m.icon;
          return (
            <div key={m.value} data-reveal className={`stagger-${index + 1} relative bg-white/[0.02] border border-white/[0.12] rounded-2xl p-6 md:p-8 card-hover`}>
              <div className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center mb-4">
                <Icon size={18} className="text-[#00e9fa]" />
              </div>
              <span className="block text-3xl md:text-4xl font-bold font-mono text-[#00e9fa] leading-none">{m.value}</span>
              <span className="block mt-2 text-sm font-semibold text-white"><AutoTerms text={m.label} /></span>
              <span className="block mt-1 text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]"><AutoTerms text={m.case} /></span>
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
