import React from 'react';
import { Globe, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import RoiCalculator from '../components/RoiCalculator';

const COPY = {
  es: {
    subtitle: 'Evidencia verificable',
    title: 'Lo que puedes comprobar hoy',
    intro: 'No publicamos métricas inventadas. Estos son puntos verificables sobre cómo trabajamos y lo que ya está en producción.',
    points: [
      { icon: Globe, value: '3 proyectos en producción', label: 'Casos reales publicados', detail: 'Tropical Biohostel, Fundación Alma y Semilla y El Ropero Mág&co tienen sitios/plataformas en línea que puedes visitar.' },
      { icon: MapPin, value: 'Bogotá, Colombia', label: 'Ubicación y cobertura', detail: 'Trabajamos desde Bogotá y atendemos empresas en Colombia de forma remota o presencial según el proyecto.' },
      { icon: MessageCircle, value: '< 24 horas hábiles', label: 'Tiempo de respuesta inicial', detail: 'Respondemos solicitudes comerciales por correo o WhatsApp en menos de 24 horas hábiles.' },
      { icon: ShieldCheck, value: 'Ley 1581 de 2012', label: 'Tratamiento de datos', detail: 'Contamos con política de tratamiento de datos y solicitamos autorización antes de enviar formularios.' },
    ],
    note: '¿Quieres estimar impacto en tu caso? Usa esta calculadora solo como referencia y la validamos contigo en un diagnóstico gratuito.',
  },
  en: {
    subtitle: 'Verifiable evidence',
    title: 'What you can verify today',
    intro: 'We do not publish made-up metrics. These are verifiable points about how we work and what is already in production.',
    points: [
      { icon: Globe, value: '3 projects in production', label: 'Real published cases', detail: 'Tropical Biohostel, Fundación Alma y Semilla, and El Ropero Mág&co have live sites/platforms you can visit.' },
      { icon: MapPin, value: 'Bogotá, Colombia', label: 'Location and coverage', detail: 'We work from Bogotá and serve companies across Colombia, remotely or on-site depending on the project.' },
      { icon: MessageCircle, value: '< 24 business hours', label: 'Initial response time', detail: 'We respond to commercial requests by email or WhatsApp within 24 business hours.' },
      { icon: ShieldCheck, value: 'Law 1581 of 2012', label: 'Data handling', detail: 'We publish a data processing policy and request authorization before submitting forms.' },
    ],
    note: 'Want to estimate impact for your case? Use this calculator as a reference only and we will validate it with you in a free diagnostic.',
  },
};

export default function MetricsSection() {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.es;

  return (
    <section className="py-24 bg-black relative overflow-hidden" id="metricas" data-reveal>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(0,233,250,0.06),transparent_28%),radial-gradient(circle_at_85%_75%,rgba(16,185,129,0.05),transparent_24%)]" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader subtitle={c.subtitle} title={c.title} />

        <p className="text-gray-400 text-base max-w-2xl mx-auto mb-12 leading-relaxed text-center">
          {c.intro}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
          {c.points.map((p) => {
            const Icon = p.icon;
            return (
              <article key={p.label} className="bg-[#050507] border border-white/10 rounded-xl p-5">
                <div className="w-10 h-10 rounded-lg border border-[#00e9fa]/25 bg-[#00e9fa]/[0.06] flex items-center justify-center text-[#00e9fa] mb-4">
                  <Icon size={18} />
                </div>
                <p className="text-lg font-semibold text-white mb-1">{p.value}</p>
                <p className="text-sm text-gray-300 mb-2">{p.label}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{p.detail}</p>
              </article>
            );
          })}
        </div>

        <div className="bg-[#050507] border border-[#00e9fa]/20 rounded-2xl p-6 md:p-8">
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">{c.note}</p>
          <RoiCalculator />
        </div>
      </div>
    </section>
  );
}
