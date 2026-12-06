import React from 'react';
import { Monitor, Database, Activity, Gamepad2, Briefcase, Globe, Bot, Boxes } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import { FadeUp } from '../components/TextReveal';
import { AutoTerms } from '../components/Term';

const SOLUTIONS_ES = [
  {
    id: 'web',
    number: '01',
    icon: Globe,
    title: 'Página web profesional',
    subtitle: 'Para que te entiendan y te contacten',
    desc: 'Diseñamos y desarrollamos un sitio web claro, rápido y fácil de usar, enfocado en que tus clientes entiendan tu oferta y te escriban.',
    idealFor: 'Negocios, emprendimientos, marcas personales y empresas que necesitan presencia digital seria.',
    benefits: [
      'Tu negocio se entiende en segundos (qué haces, dónde estás, cómo contactarte).',
      'Diseño moderno que funciona bien en celular y computador.',
      'Base lista para SEO y para medir visitas/contactos.',
    ],
    deliverables: 'Sitio web publicado, diseño responsive, formulario/WhatsApp, configuración básica de analítica y entrega guiada.',
    price: 'Cotización según alcance',
    cta: 'Cotizar mi web',
  },
  {
    id: 'app',
    number: '02',
    icon: Boxes,
    title: 'Aplicación o sistema a medida',
    subtitle: 'Para ordenar y escalar tu operación',
    desc: 'Construimos plataformas web para trabajar mejor: paneles, cotizadores, portales, automatización de procesos y sistemas internos.',
    idealFor: 'Empresas con procesos manuales, hojas de cálculo dispersas o necesidad de un producto digital propio.',
    benefits: [
      'Menos trabajo manual y menos errores operativos.',
      'Información centralizada y accesible para tu equipo.',
      'Un sistema que puede crecer por etapas (no todo de golpe).',
    ],
    deliverables: 'Diagnóstico, prototipo/alcance, desarrollo por etapas, pruebas, despliegue y acompañamiento inicial.',
    price: 'A medida (por etapas)',
    cta: 'Agendar diagnóstico',
  },
  {
    id: 'ia-3d',
    number: '03',
    icon: Bot,
    title: 'IA y automatización / 3D interactivo',
    subtitle: 'Cuando necesitas algo más potente',
    desc: 'Implementamos asistentes con IA sobre tus documentos y experiencias 3D/visuales para explicar, vender o capacitar mejor.',
    idealFor: 'Equipos con mucha información, operaciones técnicas, ventas complejas o productos que se entienden mejor en 3D.',
    benefits: [
      'Respuestas rápidas basadas en la información de tu empresa (con control).',
      'Automatización de tareas repetitivas.',
      'Visualización 3D para mostrar productos, espacios o procesos de forma clara.',
    ],
    deliverables: 'Prueba de concepto (PoC) o implementación por fases, con objetivos y métricas claras.',
    price: 'PoC / a medida',
    cta: 'Evaluar mi caso',
  },
];

const SOLUTIONS_EN = [
  {
    id: 'web',
    number: '01',
    icon: Globe,
    title: 'Professional website',
    subtitle: 'So people understand you and reach out',
    desc: 'We design and build a clear, fast, easy-to-use website focused on helping customers understand your offer and contact you.',
    idealFor: 'Businesses, startups, personal brands, and companies that need a solid online presence.',
    benefits: [
      'Your business is understood in seconds (what you do, where you are, how to contact you).',
      'Modern design that works on mobile and desktop.',
      'Ready for basic SEO and contact/visit tracking.',
    ],
    deliverables: 'Published website, responsive design, form/WhatsApp, basic analytics setup, and guided handoff.',
    price: 'Quoted by scope',
    cta: 'Get a website quote',
  },
  {
    id: 'app',
    number: '02',
    icon: Boxes,
    title: 'Custom app or system',
    subtitle: 'To organize and scale your operation',
    desc: 'We build web platforms to work better: dashboards, quoting tools, portals, process automation, and internal systems.',
    idealFor: 'Companies with manual processes, scattered spreadsheets, or the need for their own digital product.',
    benefits: [
      'Less manual work and fewer operational errors.',
      'Centralized information your team can access.',
      'A system that can grow in stages (not all at once).',
    ],
    deliverables: 'Discovery, scope/prototype, staged development, testing, deployment, and initial support.',
    price: 'Custom (staged)',
    cta: 'Book a diagnostic',
  },
  {
    id: 'ia-3d',
    number: '03',
    icon: Bot,
    title: 'AI automation / Interactive 3D',
    subtitle: 'When you need something more powerful',
    desc: 'We implement AI assistants over your documents and 3D/visual experiences to explain, sell, or train better.',
    idealFor: 'Teams with lots of information, technical operations, complex sales, or products better explained in 3D.',
    benefits: [
      'Fast answers based on your company information (with control).',
      'Automation of repetitive tasks.',
      '3D visualization to show products, spaces, or processes clearly.',
    ],
    deliverables: 'Proof of concept (PoC) or phased implementation with clear goals and metrics.',
    price: 'PoC / custom',
    cta: 'Evaluate my case',
  },
];

export default function SolucionesSection() {
  const { lang } = useLanguage();
  const solutions = lang === 'en' ? SOLUTIONS_EN : SOLUTIONS_ES;

  const t = lang === 'en' ? {
    title: 'What we can build for you',
    subtitle: 'Clear services with a clear next step. Start small and scale when it makes sense.',
    ideal: 'Ideal for',
    gets: 'What you get',
    deliverables: 'What you receive',
    price: 'Pricing',
    more: 'Need something more specific? We can scope it in a 20-minute call.',
  } : {
    title: 'Qué podemos construir para ti',
    subtitle: 'Servicios claros, con un siguiente paso simple. Puedes empezar pequeño y escalar cuando tenga sentido.',
    ideal: 'Ideal para',
    gets: 'Qué logras',
    deliverables: 'Qué recibes',
    price: 'Precio',
    more: '¿Necesitas algo más específico? Lo definimos en una llamada de 20 minutos.',
  };

  return (
    <section
      id="soluciones"
      className="relative py-24 md:py-32 lg:py-36 px-6 md:px-10 lg:px-14 max-w-[90rem] mx-auto overflow-hidden"
    >
      <FadeUp>
        <SectionHeader title={t.title} subtitle={t.subtitle} />
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mt-12">
        {solutions.map((sol, index) => {
          const Icon = sol.icon;
          return (
            <FadeUp key={sol.id} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.35 } }}
                className="group relative h-full flex flex-col bg-white/[0.02] border border-white/[0.12] rounded-2xl p-7 md:p-8 hover:border-[#00e9fa]/35 hover:bg-white/[0.03] transition-colors duration-400"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#00e9fa]" />
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00e9fa]">
                    {sol.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-1">{sol.title}</h3>
                {sol.subtitle && <p className="text-xs font-mono uppercase tracking-[0.15em] text-[#00e9fa]/80 mb-3">{sol.subtitle}</p>}
                <p className="text-sm text-gray-300 leading-relaxed mb-4"><AutoTerms text={sol.desc} /></p>

                <div className="mb-4 rounded-md bg-white/[0.03] border border-white/[0.06] p-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#00e9fa] block mb-1">{t.ideal}</span>
                  <p className="text-xs text-gray-400 leading-relaxed"><AutoTerms text={sol.idealFor} /></p>
                </div>

                <div className="mb-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-gray-500 block mb-2">{t.gets}</span>
                  <ul className="space-y-2">
                    {sol.benefits.map((b) => (
                      <li key={b} className="flex gap-2 text-xs text-gray-400 leading-relaxed">
                        <span className="text-[#00e9fa] mt-0.5">•</span>
                        <span><AutoTerms text={b} /></span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-white/[0.12] mt-auto space-y-4">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#00e9fa] block mb-1">{t.deliverables}</span>
                    <p className="text-xs text-gray-400 leading-relaxed"><AutoTerms text={sol.deliverables} /></p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-gray-500 block mb-1">{t.price}</span>
                      <p className="text-sm text-white font-medium">{sol.price}</p>
                    </div>
                    <a href="#contacto" className="inline-flex items-center justify-center rounded-full bg-[#00e9fa] text-black px-4 py-2 text-xs font-semibold hover:bg-white transition-colors">
                      {sol.cta}
                    </a>
                  </div>
                </div>
              </motion.div>
            </FadeUp>
          );
        })}
      </div>

      <FadeUp delay={0.1}>
        <div className="mt-6 lg:mt-8 relative bg-white/[0.02] border border-white/[0.12] rounded-2xl p-7 md:p-8">
          <p className="text-sm text-gray-300">{t.more}</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <a href="#contacto" className="inline-flex items-center justify-center rounded-full border border-[#00e9fa]/60 text-[#00e9fa] px-5 py-2.5 text-sm hover:bg-[#00e9fa] hover:text-black transition-colors">Agendar diagnóstico</a>
            <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20cotizar%20un%20proyecto" target="_blank" rel="noreferrer noopener" className="inline-flex items-center justify-center rounded-full border border-white/20 text-white/85 px-5 py-2.5 text-sm hover:border-[#00e9fa]/60 hover:text-[#00e9fa] transition-colors">Hablar por WhatsApp</a>
          </div>
        </div>
      </FadeUp>

            <FadeUp delay={0.1}>
        <div className="mt-6 lg:mt-8 bg-white/[0.02] border border-white/[0.12] rounded-2xl p-7 md:p-8">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#00e9fa] mb-3">{lang === 'es' ? 'Escalera de valor / Paquetes de arranque' : 'Value ladder / Quick-start packages'}</p>
          <h3 className="text-2xl font-semibold text-white mb-2">{lang === 'es' ? 'Empieza pequeño, con un siguiente paso claro.' : 'Start small, with a clear next step.'}</h3>
          <p className="text-sm text-gray-300 mb-6 max-w-2xl">{lang === 'es' ? 'Si aún no necesitas un proyecto grande, podemos iniciar con una fase corta y concreta. Cotizamos según alcance y prioridad.' : 'If you do not need a big project yet, we can start with a short, concrete phase. We quote based on scope and priority.'}</p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { t: lang==='es'?'Diagnóstico y plan':'Diagnostic & plan', d: lang==='es'?'Sesión de 20 min + mapa de oportunidades y siguiente paso recomendado.':'20-min session + opportunity map and recommended next step.', cta: lang==='es'?'Agendar diagnóstico':'Book diagnostic', href:'#contacto' },
              { t: lang==='es'?'Landing / web base':'Landing / base website', d: lang==='es'?'Una página clara para presentar tu oferta y captar contactos.':'A clear page to present your offer and capture leads.', cta: lang==='es'?'Cotizar en 1 clic':'Quote in 1 click', href:'https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20cotizar%20una%20web%20o%20landing' },
              { t: lang==='es'?'Automatización inicial':'Starter automation', d: lang==='es'?'Automatiza una tarea repetitiva (mensajes, reportes o flujo interno).':'Automate one repetitive task (messages, reports or internal flow).', cta: lang==='es'?'Cotizar en 1 clic':'Quote in 1 click', href:'https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20cotizar%20una%20automatizacion' },
            ].map((p) => (
              <div key={p.t} className="rounded-xl border border-white/10 bg-black/20 p-5">
                <p className="text-white font-medium mb-2">{p.t}</p>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{p.d}</p>
                <a href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel={p.href.startsWith('http') ? 'noreferrer noopener' : undefined} className="inline-flex items-center text-sm text-[#00e9fa] hover:text-white transition-colors">{p.cta} -></a>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>

{/* División Xlerion Game Studio */}
      <FadeUp delay={0.1}>
        <div className="mt-6 lg:mt-8 relative bg-white/[0.02] border border-white/[0.12] rounded-2xl p-7 md:p-8 hover:border-[#00e9fa]/30 transition-colors duration-300">
          <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center shrink-0">
                  <Gamepad2 size={18} className="text-[#00e9fa]" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Xlerion Game Studio
                </h3>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00e9fa] border border-[#00e9fa]/30 rounded px-2 py-1">
                  {lang === 'es' ? 'División' : 'Division'}
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                {lang === 'es'
                  ? 'División de videojuegos serios y simuladores para entrenamiento (minería, manufactura, seguridad) y experiencias 3D interactivas. Misma capacidad técnica, aplicada a aprendizaje y simulación.'
                  : 'Serious games and simulator division for training (mining, manufacturing, safety) and interactive 3D experiences. Same technical capability, applied to learning and simulation.'}
              </p>
              <Link
                to="/game-studio"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00e9fa] hover:text-white transition-colors"
              >
                {lang === 'es' ? 'Ver Game Studio →' : 'See Game Studio →'}
              </Link>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
