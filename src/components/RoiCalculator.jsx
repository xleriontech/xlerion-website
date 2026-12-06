import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Calculator, CheckCircle2, Clock, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COPY = {
  es: {
    title: 'Cuestionario de estimación',
    subtitle: 'Responde unas preguntas y te damos una estimación orientativa para tu caso.',
    step: 'Paso',
    of: 'de',
    back: 'Atrás',
    next: 'Siguiente',
    finish: 'Ver estimación',
    restart: 'Reiniciar',
    resultTitle: 'Estimación orientativa',
    resultTag: 'Estimación inicial',
    summary: 'Resumen de tu caso',
    recommended: 'Recomendación',
    timeline: 'Tiempo estimado',
    investment: 'Rango orientativo',
    impact: 'Impacto esperado',
    apply: 'Enviar este resumen y agendar diagnóstico',
    note: 'Estimación orientativa, no contractual. El alcance y precio final se confirman en diagnóstico.',
    questions: [
      { key:'need', label:'¿Qué necesitas principalmente?', options:[
        {v:'web', label:'Página web / landing', points:1},
        {v:'app', label:'Aplicación web / sistema', points:2},
        {v:'auto', label:'Automatización con IA / WhatsApp', points:2},
        {v:'3d', label:'Visualización 3D / simulador', points:3},
      ]},
      { key:'goal', label:'¿Cuál es tu objetivo principal?', options:[
        {v:'leads', label:'Conseguir más clientes/contactos', points:1},
        {v:'time', label:'Ahorrar tiempo en tareas repetitivas', points:2},
        {v:'control', label:'Tener más control/orden en la operación', points:2},
        {v:'sell', label:'Mostrar mejor mi producto/servicio', points:1},
      ]},
      { key:'size', label:'¿Qué tan grande es tu operación hoy?', options:[
        {v:'solo', label:'Emprendimiento / 1-2 personas', points:1},
        {v:'pyme', label:'Pyme / 3-15 personas', points:2},
        {v:'empresa', label:'Empresa / 16+ personas', points:3},
      ]},
      { key:'urgency', label:'¿Qué tan pronto quieres iniciar?', options:[
        {v:'now', label:'Lo antes posible', points:2},
        {v:'month', label:'Este mes', points:1},
        {v:'explore', label:'Solo estoy explorando', points:0},
      ]},
    ]
  },
  en: {
    title: 'Estimate questionnaire',
    subtitle: 'Answer a few questions and get an indicative estimate for your case.',
    step: 'Step',
    of: 'of',
    back: 'Back',
    next: 'Next',
    finish: 'See estimate',
    restart: 'Restart',
    resultTitle: 'Indicative estimate',
    resultTag: 'Initial estimate',
    summary: 'Your case summary',
    recommended: 'Recommendation',
    timeline: 'Estimated timeline',
    investment: 'Indicative range',
    impact: 'Expected impact',
    apply: 'Send this summary and book a diagnostic',
    note: 'Indicative estimate, not a contract. Final scope and price are confirmed in a diagnostic.',
    questions: [
      { key:'need', label:'What do you mainly need?', options:[
        {v:'web', label:'Website / landing page', points:1},
        {v:'app', label:'Web app / system', points:2},
        {v:'auto', label:'AI / WhatsApp automation', points:2},
        {v:'3d', label:'3D visualization / simulator', points:3},
      ]},
      { key:'goal', label:'What is your main goal?', options:[
        {v:'leads', label:'Get more leads/customers', points:1},
        {v:'time', label:'Save time on repetitive tasks', points:2},
        {v:'control', label:'Get more control/order in operations', points:2},
        {v:'sell', label:'Show my product/service better', points:1},
      ]},
      { key:'size', label:'How big is your operation today?', options:[
        {v:'solo', label:'Solo / 1-2 people', points:1},
        {v:'pyme', label:'SMB / 3-15 people', points:2},
        {v:'empresa', label:'Company / 16+ people', points:3},
      ]},
      { key:'urgency', label:'How soon do you want to start?', options:[
        {v:'now', label:'As soon as possible', points:2},
        {v:'month', label:'This month', points:1},
        {v:'explore', label:'Just exploring', points:0},
      ]},
    ]
  }
};

function getEstimate(answers, lang) {
  const es = lang !== 'en';
  const score = Object.values(answers).reduce((a, b) => a + (b?.points || 0), 0);
  const need = answers.need?.v;
  let recommendation = es ? 'Diagnóstico + plan por etapas' : 'Diagnostic + phased plan';
  let timeline = es ? '2 a 4 semanas' : '2 to 4 weeks';
  let investment = es ? '$1.5M a $4M COP (orientativo)' : 'Indicative low scope';
  let impact = es ? 'Más claridad comercial y un siguiente paso concreto.' : 'More commercial clarity and a concrete next step.';

  if (need === 'web') {
    recommendation = es ? 'Landing/web base + CTA + medición básica' : 'Base website/landing + CTA + basic tracking';
    timeline = score <= 4 ? (es ? '1 a 2 semanas' : '1 to 2 weeks') : (es ? '2 a 4 semanas' : '2 to 4 weeks');
    investment = score <= 4 ? (es ? '$900K a $2.5M COP (orientativo)' : 'Indicative small scope') : (es ? '$2M a $5M COP (orientativo)' : 'Indicative medium scope');
    impact = es ? 'Mejor presencia digital y más contactos calificados.' : 'Better digital presence and more qualified leads.';
  } else if (need === 'app') {
    recommendation = es ? 'MVP web/app por fases' : 'Phased web/app MVP';
    timeline = score <= 5 ? (es ? '3 a 6 semanas' : '3 to 6 weeks') : (es ? '6 a 10 semanas' : '6 to 10 weeks');
    investment = score <= 5 ? (es ? '$3M a $8M COP (orientativo)' : 'Indicative medium scope') : (es ? '$8M a $18M COP (orientativo)' : 'Indicative larger scope');
    impact = es ? 'Más orden operativo y procesos digitales más fáciles de controlar.' : 'More operational order and easier-to-control digital processes.';
  } else if (need === 'auto') {
    recommendation = es ? 'Automatización inicial (1 flujo clave)' : 'Starter automation (1 key flow)';
    timeline = score <= 5 ? (es ? '1 a 3 semanas' : '1 to 3 weeks') : (es ? '3 a 6 semanas' : '3 to 6 weeks');
    investment = score <= 5 ? (es ? '$1.2M a $4M COP (orientativo)' : 'Indicative small scope') : (es ? '$4M a $10M COP (orientativo)' : 'Indicative medium scope');
    impact = es ? 'Menos tareas manuales y respuestas más rápidas.' : 'Less manual work and faster responses.';
  } else if (need === '3d') {
    recommendation = es ? 'Prototipo 3D/simulador por alcance' : 'Scoped 3D/simulator prototype';
    timeline = score <= 6 ? (es ? '2 a 5 semanas' : '2 to 5 weeks') : (es ? '5 a 10 semanas' : '5 to 10 weeks');
    investment = score <= 6 ? (es ? '$3M a $9M COP (orientativo)' : 'Indicative medium scope') : (es ? '$9M a $20M COP (orientativo)' : 'Indicative larger scope');
    impact = es ? 'Mejor forma de mostrar, explicar o simular tu producto/proceso.' : 'A better way to show, explain or simulate your product/process.';
  }

  return { score, recommendation, timeline, investment, impact };
}

export default function RoiCalculator({ onApply }) {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.es;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const q = c.questions[step];
  const total = c.questions.length;
  const done = step >= total;
  const current = answers[q?.key];
  const estimate = useMemo(() => getEstimate(answers, lang), [answers, lang]);

  const select = (key, option) => setAnswers(prev => ({ ...prev, [key]: option }));

  const handleApply = () => {
    if (!onApply) return;
    const summary = c.questions.map(qq => qq.label + ' ' + (answers[qq.key]?.label || '-')).join(' | ');
    onApply({
      sector: answers.need?.label || (lang === 'en' ? 'General' : 'General'),
      nodes: answers.size?.v === 'empresa' ? 16 : answers.size?.v === 'pyme' ? 6 : 1,
      challenge: summary + ' | Recomendación: ' + estimate.recommendation + ' | Plazo: ' + estimate.timeline + ' | Rango: ' + estimate.investment,
    });
  };

  return (
    <div className="bg-[#050507] border border-[#00e9fa]/20 rounded-lg p-6 md:p-8" data-reveal>
      <div className="flex items-start gap-4 pb-5 border-b border-white/[0.08]">
        <div className="w-10 h-10 rounded-lg bg-[#00e9fa]/10 border border-[#00e9fa]/20 flex items-center justify-center text-[#00e9fa] shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-bold text-white">{c.title}</h3>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mt-1">{c.subtitle}</p>
        </div>
      </div>

      {!done ? (
        <div className="mt-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00e9fa]">{c.step} {step + 1} {c.of} {total}</p>
              <div className="w-40 h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-[#00e9fa]" style={{width: ((step+1)/total)*100 + '%'}} /></div>
            </div>
            <h4 className="text-xl font-semibold text-white mb-4">{q.label}</h4>
            <div className="space-y-3">
              {q.options.map((opt) => {
                const active = current?.v === opt.v;
                return (
                  <button key={opt.v} type="button" onClick={() => select(q.key, opt)} className={"w-full text-left rounded-xl border px-4 py-3 transition-colors " + (active ? 'border-[#00e9fa]/50 bg-[#00e9fa]/[0.08] text-white' : 'border-white/10 bg-white/[0.02] text-white/80 hover:border-white/25 hover:bg-white/[0.04]')}>
                    <div className="flex items-center gap-3">
                      <span className={"w-4 h-4 rounded-full border flex items-center justify-center " + (active ? 'border-[#00e9fa] bg-[#00e9fa]' : 'border-white/25')}>
                        {active && <span className="w-1.5 h-1.5 rounded-full bg-[#0c0c0e]" />}
                      </span>
                      <span className="text-sm">{opt.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <button type="button" onClick={() => setStep(s => Math.max(0, s-1))} disabled={step===0} className="h-10 px-4 rounded-lg border border-white/15 text-sm text-white/80 disabled:opacity-40 inline-flex items-center gap-2"><ArrowLeft size={16} />{c.back}</button>
              <button type="button" onClick={() => setStep(s => s + 1)} disabled={!current} className="h-10 px-4 rounded-lg bg-[#00e9fa] text-[#0c0c0e] text-sm font-semibold disabled:opacity-40 inline-flex items-center gap-2">
                {step === total - 1 ? c.finish : c.next} <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="bg-void/60 border border-white/[0.08] rounded-lg p-5">
            <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00e9fa] mb-4">{c.summary}</p>
            <div className="space-y-3">
              {c.questions.map((qq, i) => (
                <div key={qq.key} className="text-sm">
                  <p className="text-white/40 text-xs mb-1">{i+1}. {qq.label}</p>
                  <p className="text-white/85">{answers[qq.key]?.label || (lang==='en' ? 'Not answered yet' : 'Sin responder aún')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-6">
          <div className="bg-void/60 border border-[#00e9fa]/20 rounded-lg p-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <span className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#00e9fa]"><Sparkles className="w-3.5 h-3.5" /> {c.resultTitle}</span>
              <span className="text-[10px] font-mono text-gray-500">{c.resultTag}</span>
            </div>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-lg bg-[#0a0a0b]/80 border border-white/[0.08]">
                <p className="text-[11px] font-mono text-gray-400 mb-1">{c.recommended}</p>
                <p className="text-sm font-semibold text-white">{estimate.recommendation}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#0a0a0b]/80 border border-white/[0.08]">
                <p className="text-[11px] font-mono text-gray-400 mb-1">{c.timeline}</p>
                <p className="text-sm font-semibold text-[#00e9fa] flex items-center gap-2"><Clock size={15} /> {estimate.timeline}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#0a0a0b]/80 border border-white/[0.08]">
                <p className="text-[11px] font-mono text-gray-400 mb-1">{c.investment}</p>
                <p className="text-sm font-semibold text-white">{estimate.investment}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#0a0a0b]/80 border border-white/[0.08]">
                <p className="text-[11px] font-mono text-gray-400 mb-1">{c.impact}</p>
                <p className="text-sm font-semibold text-white">{estimate.impact}</p>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-gray-500 leading-relaxed">{c.note}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {onApply && <button type="button" onClick={handleApply} className="xl-btn-primary !text-xs"><span>{c.apply}</span><ArrowRight className="w-4 h-4" /></button>}
              <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20una%20estimaci%C3%B3n%20para%20mi%20proyecto." target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-lg border border-[#25D366]/30 bg-[#25D366]/[0.08] px-4 py-2.5 text-xs font-semibold text-[#86efac] hover:bg-[#25D366]/[0.14]"><MessageCircle size={14} /> WhatsApp</a>
              <button type="button" onClick={() => { setStep(0); setAnswers({}); }} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs text-white/80 hover:bg-white/[0.05]">{c.restart}</button>
            </div>
          </div>

          <div className="bg-void/60 border border-white/[0.08] rounded-lg p-5">
            <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00e9fa] mb-4">{c.summary}</p>
            <div className="space-y-3">
              {c.questions.map((qq, i) => (
                <div key={qq.key} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-[#00e9fa] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white/40 text-xs mb-1">{i+1}. {qq.label}</p>
                    <p className="text-sm text-white/90">{answers[qq.key]?.label || '-'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
