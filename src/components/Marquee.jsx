import React from 'react';
import { MapPin, Wrench, Users, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ITEMS = {
  es: [
    { icon: MapPin, label: 'Dónde estamos', value: 'Bogotá, Colombia (atención en todo el país)' },
    { icon: Wrench, label: 'Qué hacemos', value: 'Sitios web, aplicaciones, IA y visualización 3D' },
    { icon: Users, label: 'Para quién', value: 'Empresas, industria, turismo y equipos de operación' },
    { icon: MessageCircle, label: 'Cómo empezar', value: 'Diagnóstico inicial de 20 min, sin costo' },
  ],
  en: [
    { icon: MapPin, label: 'Where', value: 'Bogotá, Colombia (serving nationwide)' },
    { icon: Wrench, label: 'What we do', value: 'Websites, apps, AI and 3D visualization' },
    { icon: Users, label: 'Who we help', value: 'Businesses, industry, tourism and operations teams' },
    { icon: MessageCircle, label: 'How to start', value: 'Free 20-minute initial diagnostic' },
  ],
};

export default function Marquee() {
  const { lang } = useLanguage();
  const items = ITEMS[lang] || ITEMS.es;

  return (
    <section className="border-y border-white/[0.12] bg-void/80" aria-label={lang === 'en' ? 'Key information' : 'Información clave'}>
      <div className="max-w-[100rem] mx-auto px-6 md:px-10 lg:px-14 py-6 md:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#00e9fa]/25 bg-[#00e9fa]/[0.06] text-[#00e9fa]">
                  <Icon size={16} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00e9fa]/80 mb-1">{item.label}</p>
                  <p className="text-sm text-gray-300 leading-relaxed">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
