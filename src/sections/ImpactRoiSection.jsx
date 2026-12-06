import React, { useState } from 'react';
import { Calculator, CheckCircle2, Clock, MapPin, ShieldCheck, ExternalLink, MessageSquare, FileSearch, Wrench, Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import RoiCalculator from '../components/RoiCalculator';
import { scrollToTarget } from '../lib/scroll';

export default function ImpactRoiSection() {
  const { lang } = useLanguage();
  const [showCalc, setShowCalc] = useState(false);
  const es = lang !== 'en';

  const proofs = es ? [
    { icon: CheckCircle2, value: 'Proyectos reales', label: 'En producción y con usuarios', case: 'Casos públicos que puedes ver en vivo', href: '#casos' },
    { icon: MapPin, value: 'Bogotá, Colombia', label: 'Atención en todo el país', case: 'Trabajo remoto y acompañamiento cercano' },
    { icon: Clock, value: '< 24 h hábiles', label: 'Tiempo de respuesta', case: 'Diagnóstico inicial y siguiente paso claro' },
    { icon: ShieldCheck, value: 'Datos protegidos', label: 'Ley 1581 de 2012 (Habeas Data)', case: 'Política de tratamiento de datos visible', href: '/legal/privacidad' },
  ] : [
    { icon: CheckCircle2, value: 'Real projects', label: 'Live and used by real people', case: 'Public cases you can see live', href: '#casos' },
    { icon: MapPin, value: 'Bogotá, Colombia', label: 'Serving nationwide', case: 'Remote work and close support' },
    { icon: Clock, value: '< 24 business hours', label: 'Response time', case: 'Initial diagnostic and clear next step' },
    { icon: ShieldCheck, value: 'Data protected', label: 'Law 1581 of 2012 (Habeas Data)', case: 'Visible data processing policy', href: '/legal/privacidad' },
  ];

  const steps = es ? [
    { icon: MessageSquare, title: '1. Diagnóstico', desc: 'Entendemos tu objetivo, contexto y prioridad en una llamada corta (20 min).' },
    { icon: FileSearch, title: '2. Propuesta clara', desc: 'Te damos alcance, opciones y siguiente paso sin tecnicismos innecesarios.' },
    { icon: Wrench, title: '3. Implementación', desc: 'Construimos por etapas para que veas avance y puedas validar pronto.' },
    { icon: Rocket, title: '4. Entrega y acompañamiento', desc: 'Publicamos, ajustamos y dejamos base para mantenimiento/evolución.' },
  ] : [
    { icon: MessageSquare, title: '1. Diagnostic', desc: 'We understand your goal, context and priority in a short call (20 min).' },
    { icon: FileSearch, title: '2. Clear proposal', desc: 'We give you scope, options and next step without unnecessary jargon.' },
    { icon: Wrench, title: '3. Implementation', desc: 'We build in stages so you can see progress and validate early.' },
    { icon: Rocket, title: '4. Delivery & support', desc: 'We launch, adjust and leave a base for maintenance/evolution.' },
  ];

  const expect = es ? [
    'Alcance y prioridades definidos antes de construir.',
    'Comunicación directa por WhatsApp/correo y seguimiento por etapas.',
    'Entregables funcionales (web/app/demo) que puedes revisar.',
    'Enfoque en claridad comercial: qué se hace, para qué y qué sigue.',
  ] : [
    'Scope and priorities defined before building.',
    'Direct communication via WhatsApp/email and staged follow-up.',
    'Functional deliverables (web/app/demo) you can review.',
    'Commercial clarity: what is done, why, and what comes next.',
  ];

  const t = es ? {
    title: 'Razones claras para confiar',
    subtitle: 'Sin números inflados: pruebas reales, proceso claro y contacto directo.',
    note: '¿Quieres una estimación rápida? Responde el cuestionario y lo revisamos contigo en un diagnóstico gratuito.',
    open: 'Abrir cuestionario de estimación',
    close: 'Ocultar cuestionario',
    process: 'Cómo trabajamos',
    expectTitle: 'Qué puedes esperar',
    cta: 'Agendar diagnóstico gratis',
    cta2: 'Hablar por WhatsApp',
  } : {
    title: 'Clear reasons to trust us',
    subtitle: 'No inflated numbers: real proof, clear process and direct contact.',
    note: 'Want a quick estimate? Answer the questionnaire and we’ll review it with you in a free diagnostic.',
    open: 'Open estimate questionnaire',
    close: 'Hide questionnaire',
    process: 'How we work',
    expectTitle: 'What you can expect',
    cta: 'Book a free diagnostic',
    cta2: 'Chat on WhatsApp',
  };

  const handleApply = (prefill) => {
    window.__xlerion_poc_prefill = prefill;
    window.dispatchEvent(new CustomEvent('xlerion:poc-prefill', { detail: prefill }));
    const el = document.getElementById('contacto');
    if (el) scrollToTarget(el, { offset: -80 });
  };

  return (
    <section id="impacto" className="relative py-24 md:py-32 lg:py-36 px-6 md:px-10 lg:px-14 max-w-[90rem] mx-auto overflow-hidden">
      <div data-reveal>
        <SectionHeader title={t.title} subtitle={t.subtitle} />
      </div>

      <div data-reveal className="stagger-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
        {proofs.map((m, index) => {
          const Icon = m.icon;
          return (
            <div key={m.label} data-reveal className={`stagger-${index + 1} relative bg-white/[0.02] border border-white/[0.12] rounded-2xl p-6 md:p-8 card-hover`}>
              <div className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center mb-4">
                <Icon size={18} className="text-[#00e9fa]" />
              </div>
              <span className="block text-xl md:text-2xl font-bold text-[#00e9fa] leading-tight">{m.value}</span>
              <span className="block mt-2 text-sm font-semibold text-white">{m.label}</span>
              <span className="block mt-1 text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">{m.case}</span>
              {m.href && (
                <a href={m.href} className="mt-4 inline-flex items-center gap-1 text-xs text-[#00e9fa] hover:text-white transition-colors">
                  {es ? 'Ver más' : 'See more'} <ExternalLink size={12} />
                </a>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <div data-reveal className="rounded-2xl border border-white/[0.12] bg-white/[0.02] p-6 md:p-8">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#00e9fa] mb-3">{t.process}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center">
                      <Icon size={16} className="text-[#00e9fa]" />
                    </div>
                    <p className="text-sm font-semibold text-white">{s.title}</p>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div data-reveal className="rounded-2xl border border-[#00e9fa]/20 bg-[linear-gradient(180deg,rgba(0,233,250,0.06),rgba(255,255,255,0.02))] p-6 md:p-8">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#00e9fa] mb-3">{t.expectTitle}</p>
          <div className="space-y-3">
            {expect.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 size={16} className="text-[#00e9fa] mt-0.5 shrink-0" />
                <p className="text-sm text-gray-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contacto" className="inline-flex h-10 items-center rounded-lg bg-[#00e9fa] px-4 text-sm font-semibold text-[#0c0c0e] hover:bg-white transition-colors">{t.cta}</a>
            <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20hablar%20sobre%20un%20proyecto." target="_blank" rel="noreferrer noopener" className="inline-flex h-10 items-center rounded-lg border border-[#25D366]/30 bg-[#25D366]/[0.08] px-4 text-sm font-semibold text-[#86efac] hover:bg-[#25D366]/[0.14] transition-colors">{t.cta2}</a>
          </div>
        </div>
      </div>

      <div data-reveal className="stagger-2 mt-8 pt-8 border-t border-white/[0.08] space-y-6">
        <div className="bg-[#050507] border border-[#00e9fa]/30 rounded-lg p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-sm text-[#00e9fa] font-mono uppercase tracking-[0.2em] leading-relaxed max-w-4xl">{t.note}</p>
          <button type="button" onClick={() => setShowCalc((v) => !v)} className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg border border-[#00e9fa]/50 text-[#00e9fa] px-4 py-2.5 text-xs font-mono uppercase tracking-wider hover:bg-[#00e9fa]/10 transition-colors">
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
