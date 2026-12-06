import React, { useState } from 'react';
import {
  TreePine,
  Sprout,
  ShoppingBag,
  MapPin,
  ExternalLink,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import { FadeUp } from '../components/TextReveal';

const COPY = {
  es: {
    subtitle: 'Proyectos reales, en línea, hechos por Xlerion en Colombia.',
    title: 'Proyectos reales',
    intro: 'No son maquetas: son plataformas que ya están funcionando y que personas reales usan.',
    liveLabel: 'Ver sitio en vivo',
    locationLabel: 'Ubicación',
    stackLabel: 'Qué se usó',
    impactLabel: 'Resultado',
    imageAlt: 'Captura del sitio en producción',
  },
  en: {
    subtitle: 'Real projects, live, built by Xlerion in Colombia.',
    title: 'Real projects',
    intro: 'Not mockups: these are live platforms used by real people.',
    liveLabel: 'View live site',
    locationLabel: 'Location',
    stackLabel: 'What we used',
    impactLabel: 'Result',
    imageAlt: 'Screenshot of the live site',
  },
};

const CASES_ES = [
  {
    id: 'tropical-biohostel',
    icon: TreePine,
    category: 'Turismo y hospedaje',
    title: 'Tropical Biohostel',
    image: '/images/casos/tropical-biohostel.jpg',
    imageAlt: 'Tropical Biohostel en Nocaima, Cundinamarca: sitio de turismo y hospedaje rural',
    tagline: 'Sitio web para mostrar el hospedaje, atraer visitantes y facilitar reservas.',
    description: 'Creamos el sitio web de Tropical Biohostel (Nocaima, Cundinamarca) para presentar el lugar, sus experiencias y opciones de hospedaje de forma clara y visual.',
    url: 'https://tropicalbiohostel.com/',
    location: 'Nocaima, Cundinamarca',
    metrics: [
      { value: '30%', label: 'Bosque nativo' },
      { value: '~400', label: 'Plantas de café' },
      { value: '10 min', label: 'Del casco urbano' },
    ],
    techStack: 'Sitio web + catálogo + experiencia 3D + búsqueda',
    impact: 'El negocio tiene una presencia digital clara para mostrar su oferta y recibir interesados.',
  },
  {
    id: 'alma-semilla',
    icon: Sprout,
    category: 'Fundación / educación',
    title: 'Fundación Alma y Semilla',
    image: '/images/casos/alma-semilla.jpg',
    imageAlt: 'Fundación Alma y Semilla en Chía, Cundinamarca: plataforma web institucional',
    tagline: 'Plataforma web para visibilizar el trabajo social y organizar su conocimiento.',
    description: 'Construimos una plataforma para la Fundación Alma y Semilla (Chía, Cundinamarca) que comunica su impacto y organiza información con herramientas digitales modernas.',
    url: 'https://alma-semilla.xlerionultimate.workers.dev/',
    location: 'Chía, Cundinamarca',
    metrics: [
      { value: '1.200+', label: 'Niños, niñas y jóvenes' },
      { value: '38', label: 'Huertas escolares' },
      { value: '140', label: 'Mujeres en emprendimientos' },
    ],
    techStack: 'Plataforma web + contenido organizado + experiencias interactivas',
    impact: 'La fundación puede mostrar su trabajo y su impacto con una plataforma digital propia.',
  },
  {
    id: 'el-ropero-magco',
    icon: ShoppingBag,
    category: 'Tienda online / moda circular',
    title: 'El Ropero Mag&co',
    image: '/images/casos/el-ropero-magco.jpg',
    imageAlt: 'El Ropero Mag&co en Bogotá: tienda online de moda circular',
    tagline: 'Tienda online para vender ropa de segunda mano con una experiencia moderna.',
    description: 'Desarrollamos la tienda online de El Ropero Mag&co (Bogotá) para mostrar productos, gestionar ventas y ofrecer una experiencia de compra clara.',
    url: 'https://elropero-magico-platform.xlerionultimate.workers.dev/',
    location: 'Chapinero, Bogotá',
    metrics: [
      { value: '+36M', label: 'Litros de agua ahorrados' },
      { value: '23', label: 'Puntos de revisión por prenda' },
      { value: 'Mismo día', label: 'Envío en Bogotá' },
    ],
    techStack: 'Tienda online + catálogo + pagos + experiencia visual',
    impact: 'El negocio puede vender en línea con un catálogo claro y proceso de compra digital.',
  },
];

const CASES_EN = [
  {
    id: 'tropical-biohostel',
    icon: TreePine,
    category: 'Tourism & lodging',
    title: 'Tropical Biohostel',
    image: '/images/casos/tropical-biohostel.jpg',
    imageAlt: 'Tropical Biohostel in Nocaima, Cundinamarca: tourism and rural lodging website',
    tagline: 'Website to showcase lodging, attract visitors, and make booking easier.',
    description: 'We built the Tropical Biohostel website (Nocaima, Cundinamarca) to present the place, experiences, and lodging options clearly and visually.',
    url: 'https://tropicalbiohostel.com/',
    location: 'Nocaima, Cundinamarca',
    metrics: [
      { value: '30%', label: 'Native forest' },
      { value: '~400', label: 'Coffee plants' },
      { value: '10 min', label: 'From town center' },
    ],
    techStack: 'Website + catalog + 3D experience + search',
    impact: 'The business now has a clear digital presence to show its offer and receive inquiries.',
  },
  {
    id: 'alma-semilla',
    icon: Sprout,
    category: 'Foundation / education',
    title: 'Alma y Semilla Foundation',
    image: '/images/casos/alma-semilla.jpg',
    imageAlt: 'Alma y Semilla Foundation in Chía, Cundinamarca: institutional web platform',
    tagline: 'Web platform to showcase social impact and organize knowledge.',
    description: 'We built a platform for Alma y Semilla Foundation (Chía, Cundinamarca) to communicate impact and organize information with modern digital tools.',
    url: 'https://alma-semilla.xlerionultimate.workers.dev/',
    location: 'Chía, Cundinamarca',
    metrics: [
      { value: '1,200+', label: 'Children and youth' },
      { value: '38', label: 'School gardens' },
      { value: '140', label: 'Women in ventures' },
    ],
    techStack: 'Web platform + organized content + interactive experiences',
    impact: 'The foundation can show its work and impact through its own digital platform.',
  },
  {
    id: 'el-ropero-magco',
    icon: ShoppingBag,
    category: 'Online store / circular fashion',
    title: 'El Ropero Mag&co',
    image: '/images/casos/el-ropero-magco.jpg',
    imageAlt: 'El Ropero Mag&co in Bogotá: circular fashion online store',
    tagline: 'Online store to sell second-hand clothing with a modern experience.',
    description: 'We built the El Ropero Mag&co online store (Bogotá) to showcase products, manage sales, and offer a clear shopping experience.',
    url: 'https://elropero-magico-platform.xlerionultimate.workers.dev/',
    location: 'Chapinero, Bogotá',
    metrics: [
      { value: '+36M', label: 'Liters of water saved' },
      { value: '23', label: 'Review points per garment' },
      { value: 'Same day', label: 'Bogotá shipping' },
    ],
    techStack: 'Online store + catalog + payments + visual experience',
    impact: 'The business can sell online with a clear catalog and digital checkout flow.',
  },
];

export default function CasosExitoSection() {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.es;
  const cases = lang === 'en' ? CASES_EN : CASES_ES;
  const [bioKey, setBioKey] = useState('');
  const [bioUnlocked, setBioUnlocked] = useState(false);
  const [bioError, setBioError] = useState('');
  const unlockBio = (e) => {
    e.preventDefault();
    if (bioKey.trim() === '81720164') { setBioUnlocked(true); setBioError(''); }
    else setBioError(lang === 'en' ? 'Invalid key.' : 'Clave incorrecta.');
  };

  return (
    <section
      id="casos"
      className="relative py-24 md:py-32 lg:py-36 px-6 md:px-10 lg:px-14 max-w-[90rem] mx-auto overflow-hidden"
    >
      <div
        className="absolute top-1/3 right-0 w-[min(500px,100%)] h-[320px] bg-[#00e9fa]/[0.03] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative">
        <FadeUp>
          <SectionHeader title={c.title} subtitle={c.subtitle} />
        </FadeUp>

        <FadeUp delay={0.05}>
          <p className="max-w-3xl -mt-8 mb-14 text-sm md:text-base text-gray-400 leading-relaxed font-sans">
            {c.intro}
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cases.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeUp key={item.id} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -6, transition: { duration: 0.35 } }}
                className="group relative h-full flex flex-col bg-white/[0.02] border border-white/[0.12] rounded-2xl overflow-hidden hover:border-[#00e9fa]/30 transition-colors duration-300"
              >
                <div className="h-44 border-b border-white/[0.08] bg-void relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-60 saturate-[0.7] group-hover:opacity-90 group-hover:saturate-100 group-hover:scale-[1.03] transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" aria-hidden="true" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Icon size={16} className="text-[#00e9fa] shrink-0" aria-hidden="true" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-200">{item.category}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-300 font-mono">
                      <MapPin size={10} className="text-[#00e9fa]" aria-hidden="true" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#00e9fa] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#00e9fa]/80 leading-relaxed mb-3">{item.tagline}</p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-5">{item.description}</p>

                  <div className="grid grid-cols-3 gap-3 mb-6 py-4 border-y border-white/[0.06]">
                    {item.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <span className="block text-lg font-bold font-mono text-white">{m.value}</span>
                        <span className="block text-[9px] font-mono uppercase tracking-[0.12em] text-gray-500 mt-1 leading-tight">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-gray-500 block mb-2">
                      {c.stackLabel}
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed">{item.techStack}</p>
                  </div>

                  <div className="mb-6 flex-1">
                    <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#00e9fa] block mb-2">
                      {c.impactLabel}
                    </span>
                    <p className="text-xs text-gray-400 leading-relaxed">{item.impact}</p>
                  </div>

                  <div className="pt-5 border-t border-white/[0.08]">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00e9fa] hover:text-white transition-colors duration-300"
                    >
                      {c.liveLabel}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
              </FadeUp>
            );
          })}

          <FadeUp delay={0.24}>
          <motion.article
            whileHover={{ y: -6, transition: { duration: 0.35 } }}
            className="group relative h-full flex flex-col bg-white/[0.02] border border-[#00C9A7]/20 rounded-2xl overflow-hidden hover:border-[#00C9A7]/40 transition-colors duration-300"
          >
            <div className="h-44 border-b border-white/[0.08] bg-gradient-to-br from-[#031a16] via-void to-[#0a1a10] relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, #00C9A7 0, transparent 50%), radial-gradient(circle at 75% 70%, #39F0C2 0, transparent 45%)' }} />
              <div className="relative text-center px-6">
                <Lock size={28} className="text-[#00C9A7] mx-auto mb-3" aria-hidden="true" />
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#00C9A7]/80 block">{lang === 'en' ? 'Restricted access' : 'Acceso restringido'}</span>
              </div>
            </div>
            <div className="p-6 md:p-7 flex flex-col flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Sprout size={16} className="text-[#00C9A7]" aria-hidden="true" />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-200">{lang === 'en' ? 'Eco-sustainable tourism / Investment' : 'Turismo eco-sostenible / Inversión'}</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#00C9A7] transition-colors duration-300">Biohostels — Terravista</h3>
              <p className="text-sm text-[#00C9A7]/80 leading-relaxed mb-3">{lang === 'en' ? 'Private project documentation: business model, operations, finances and roadmap.' : 'Documentación privada del proyecto: modelo de negocio, operación, finanzas y hoja de ruta.'}</p>
              <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">{lang === 'en' ? 'Includes master plan, ESG/SDG framework, corporate structure, financial model and diagnosis. Access protected by key.' : 'Incluye plan maestro, marco ESG/ODS, estructura societaria, modelo financiero y diagnóstico. Acceso protegido por clave.'}</p>
              <div className="pt-5 border-t border-white/[0.08]">
                {!bioUnlocked ? (
                  <form onSubmit={unlockBio} className="space-y-2">
                    <label htmlFor="bio-case-key" className="block font-mono text-[9px] uppercase tracking-[0.15em] text-gray-500">{lang === 'en' ? 'Access key' : 'Clave de acceso'}</label>
                    <div className="flex gap-2">
                      <input id="bio-case-key" type="password" value={bioKey} onChange={(e) => setBioKey(e.target.value)} className="min-w-0 flex-1 rounded-md border border-white/15 bg-void/40 px-3 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#00C9A7]/60" placeholder={lang === 'en' ? 'Enter password' : 'Ingresar clave'} autoComplete="off" />
                      <button type="submit" className="shrink-0 rounded-md border border-[#00C9A7]/60 text-[#00C9A7] px-3 py-2 text-sm hover:bg-[#00C9A7] hover:text-black transition-colors">{lang === 'en' ? 'Open' : 'Entrar'}</button>
                    </div>
                    {bioError && <p className="text-xs text-red-400">{bioError}</p>}
                  </form>
                ) : (
                  <Link to="/proyectos/biohostels" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00C9A7] hover:text-white transition-colors duration-300">
                    {lang === 'en' ? 'Open documentation' : 'Abrir documentación'} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
