import React from 'react';
import {
  Layers,
  Lock,
  ShieldCheck,
  Cloud,
  Server,
  Database,
  Cpu,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import { AutoTerms } from '../components/Term';

const COPY = {
  es: {
    subtitle: 'No necesitas saber de tecnología para confiar: te explicamos lo importante en simple.',
    title: 'Tecnología confiable y datos protegidos',
    archTitle: 'Cómo construimos tus soluciones',
    archItems: [
      { icon: Layers, title: 'Lo que ves', desc: 'Páginas y aplicaciones fáciles de usar, en computador y celular. También experiencias 3D cuando aportan valor.' },
      { icon: Server, title: 'Lo que hace funcionar todo', desc: 'Sistemas y servidores estables para que tu producto funcione bien y pueda crecer.' },
      { icon: Database, title: 'Datos e IA', desc: 'Cuando aplica, usamos IA y bases de datos para organizar información y responder con contexto.' },
      { icon: Cloud, title: 'Nube o instalación propia', desc: 'Podemos trabajar en la nube o en infraestructura del cliente, según lo que necesites.' },
    ],
    secTitle: 'Seguridad y cuidado de datos',
    secItems: [
      { icon: Lock, title: 'Conexiones seguras', desc: 'Usamos cifrado y buenas prácticas para proteger la información en tránsito y en almacenamiento.' },
      { icon: ShieldCheck, title: 'Control de acceso', desc: 'Definimos quién puede ver y hacer qué, según roles y necesidades del negocio.' },
      { icon: Cpu, title: 'Cumplimiento en Colombia', desc: 'Tratamos datos personales conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013 (Habeas Data).' },
      { icon: ShieldCheck, title: 'Calidad y mantenimiento', desc: 'Entregamos con pruebas, control de cambios y documentación para que el proyecto sea mantenible.' },
    ],
  },
  en: {
    subtitle: 'You do not need to be technical to trust the work: here is what matters, in plain language.',
    title: 'Reliable technology and protected data',
    archTitle: 'How we build your solutions',
    archItems: [
      { icon: Layers, title: 'What you see', desc: 'Easy-to-use websites and apps on desktop and mobile. 3D experiences when they add value.' },
      { icon: Server, title: 'What makes it work', desc: 'Stable systems and servers so your product works well and can grow.' },
      { icon: Database, title: 'Data & AI', desc: 'When useful, we use AI and databases to organize information and answer with context.' },
      { icon: Cloud, title: 'Cloud or on-premise', desc: 'We can deploy in the cloud or on client infrastructure, depending on your needs.' },
    ],
    secTitle: 'Security and data care',
    secItems: [
      { icon: Lock, title: 'Secure connections', desc: 'We use encryption and good practices to protect data in transit and at rest.' },
      { icon: ShieldCheck, title: 'Access control', desc: 'We define who can see and do what, based on roles and business needs.' },
      { icon: Cpu, title: 'Colombian compliance', desc: 'We handle personal data under Law 1581 of 2012 and Decree 1377 of 2013 (Habeas Data).' },
      { icon: ShieldCheck, title: 'Quality and maintainability', desc: 'We deliver with testing, change control, and documentation so the project can be maintained.' },
    ],
  },
};

export default function TechStackSecuritySection({ onOpenPoC }) {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.es;

  return (
    <section
      id="arquitectura"
      className="relative py-24 md:py-32 lg:py-36 px-6 md:px-10 lg:px-14 max-w-[90rem] mx-auto overflow-hidden"
    >
      <div data-reveal>
        <SectionHeader title={c.title} subtitle={c.subtitle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-12">
        <div data-reveal className="stagger-1 relative bg-white/[0.02] border border-white/[0.12] rounded-2xl p-6 md:p-8 card-hover">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center shrink-0">
              <Layers size={18} className="text-[#00e9fa]" />
            </span>
            <h3 className="text-lg font-semibold text-white"><AutoTerms text={c.archTitle} /></h3>
          </div>

          <div className="space-y-4">
            {c.archItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3 p-4 rounded-lg bg-white/[0.02] border border-white/[0.08] hover:border-[#00e9fa]/30 transition-colors duration-300">
                  <span className="w-8 h-8 rounded-md bg-[#0b1018] border border-[#00e9fa]/30 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-[#00e9fa]" />
                  </span>
                  <div>
                    <span className="block text-sm font-semibold text-white"><AutoTerms text={item.title} /></span>
                    <span className="block text-xs text-gray-400 leading-relaxed mt-0.5"><AutoTerms text={item.desc} /></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div data-reveal className="stagger-2 relative bg-white/[0.02] border border-white/[0.12] rounded-2xl p-6 md:p-8 card-hover">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center shrink-0">
              <ShieldCheck size={18} className="text-[#00e9fa]" />
            </span>
            <h3 className="text-lg font-semibold text-white"><AutoTerms text={c.secTitle} /></h3>
          </div>

          <div className="space-y-4">
            {c.secItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3 p-4 rounded-lg bg-white/[0.02] border border-white/[0.08] hover:border-[#00e9fa]/30 transition-colors duration-300">
                  <span className="w-8 h-8 rounded-md bg-[#0b1018] border border-[#00e9fa]/30 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-[#00e9fa]" />
                  </span>
                  <div>
                    <span className="block text-sm font-semibold text-white"><AutoTerms text={item.title} /></span>
                    <span className="block text-xs text-gray-400 leading-relaxed mt-0.5"><AutoTerms text={item.desc} /></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
