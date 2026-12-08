import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAnalytics } from '../hooks/useAnalytics';
import useScrollAnimation from '../hooks/useScrollAnimation';
import usePageSEO from '../hooks/usePageSEO';
import { BIO } from '../sections/biohostels-docs/ui';
import { IdentidadMarca, LibroMaestro, ModeloNegocio, OportunidadInversion, ResumenEjecutivo } from '../sections/biohostels-docs/PartA';
import { BlockchainTransparencia, DashboardIoT, EcosistemaIoT } from '../sections/biohostels-docs/PartB';
import { ElFlecho, ModeloInversion, RetornosProyecciones } from '../sections/biohostels-docs/PartC';
import { BioCoin, MarcoLegal, Roadmap } from '../sections/biohostels-docs/PartD';
import { BioQuest } from '../sections/biohostels-docs/PartBioQuest';
import { EstructuraSocietariaGobernanza, PlanMaestroHow, PlanMaestroWhat, PlanMaestroWhen, PlanMaestroWhere, PlanMaestroWho, PlanMaestroWhy } from '../sections/biohostels-docs/PartPlanMaestro5W';
import { NegociosNichos } from '../sections/biohostels-docs/PartNegociosNichos';
import { EstatutosCamaraComercio } from '../sections/biohostels-docs/PartEstatutos';
import { ModeloFinanciero } from '../sections/biohostels-docs/PartFinanciero';
import { ApadrinamientoESG } from '../sections/biohostels-docs/PartESG';
import PartDiagnostico from '../sections/biohostels-docs/PartDiagnostico';
import { useLanguage } from '../context/LanguageContext';

const DOCS = [
  {
    href: '/documents/biohostels/proyectoFinalBiohostels.html',
    name: 'Documento Maestro del Proyecto',
    file: 'proyectoFinalBiohostels.html',
    desc: 'Visión completa: marca, libro maestro, modelo de negocio, inversión, El Flecho, BioCoin, marco legal y roadmap.',
    tag: 'HTML',
    color: BIO.teal,
  },
  {
    href: '/documents/biohostels/BioBlockchainDocumento.html',
    name: 'Documento para Inversionistas · IoT + Blockchain',
    file: 'BioBlockchainDocumento.html',
    desc: 'Enfoque inversionista: IoT, blockchain, modelo de inversión, retornos, proyecciones, impuestos y roadmap.',
    tag: 'HTML',
    color: BIO.info,
  },
  {
    href: '/documents/biohostels/BioBlockchain.html',
    name: 'Dashboard IoT & Blockchain (Demo)',
    file: 'BioBlockchain.html',
    desc: 'Demo visual del dashboard privado/público: métricas IoT, alertas, producción comunitaria y trazabilidad blockchain.',
    tag: 'HTML',
    color: BIO.accent,
  },
  {
    href: '/documents/biohostels/Propiedad-Fraccionada-vs-Fideicomiso.pdf',
    name: 'Propiedad Fraccionada vs. Fideicomiso Inmobiliario',
    file: 'Propiedad-Fraccionada-vs-Fideicomiso.pdf',
    desc: 'Análisis comparativo de los dos caminos de inversión en bio-villas autosostenibles en Colombia.',
    tag: 'PDF',
    color: '#E8E8E8',
  },
  {
    href: '/documents/biohostels/biogamification.html',
    name: 'BioQuest · Gamificación Ecológica',
    file: 'biogamification.html',
    desc: 'Sistema de gamificación: BioQuest, rareza de especies, BioCoin rewards, gameplay, integración técnica y roadmap de implementación.',
    tag: 'HTML',
    color: BIO.teal,
  },
  {
    href: '/documents/biohostels/Biohostels_Colombia_Plan_Maestro_5W.pdf',
    name: 'BIOHOSTELS® S.A.S. · Plan Maestro y Estructura 5W',
    file: 'Biohostels_Colombia_Plan_Maestro_5W.pdf',
    desc: 'Plan maestro bajo metodología 5W: propósito, cap table, cobertura territorial, producto/22 Sellos BIO, roadmap de revalorización y modelo financiero/presupuesto.',
    tag: 'PDF',
    color: '#D4A373',
  },
  {
    href: '/documents/biohostels/Biohostels_Estatutos_Camara_Comercio.pdf',
    name: 'Estatutos de Constitución y Guía Cámara de Comercio',
    file: 'Biohostels_Estatutos_Camara_Comercio.pdf',
    desc: 'Resumen ejecutivo de estatutos S.A.S. (Ley 1258/2008), objeto social, capital, gobierno corporativo y guía de registro en Cámara de Comercio/DIAN/RNT.',
    tag: 'PDF',
    color: '#60a5fa',
  },
  {
    href: '/documents/biohostels/Biohostels_Estructura_Societaria.pdf',
    name: 'Estructura Societaria, Presupuesto y Pitch Ángel',
    file: 'Biohostels_Estructura_Societaria.pdf',
    desc: 'Estructura societaria $3.000M COP + Casa Candelaria, distribución $500M, punto de equilibrio, tarifas, rondas de valoración y pitch ejecutivo para ángel inversionista.',
    tag: 'PDF',
    color: '#a78bfa',
  },
  {
    href: '/documents/biohostels/Biohostels_Marco_Estrategico_ESG.pdf',
    name: 'Marco Estratégico de 10 Nichos y Apadrinamiento ESG',
    file: 'Biohostels_Marco_Estrategico_ESG.pdf',
    desc: 'Arquitectura multilateral, 10 nichos de negocio, modelo trilateral de apadrinamiento corporativo ESG, matriz de marcas aliadas y smart contracts/Wava+Bre-B.',
    tag: 'PDF',
    color: '#00C9A7',
  },
  {
    href: '/documents/biohostels/Biohostels_Modelo_Financiero.xlsx',
    name: 'Modelo Financiero Biohostels (Excel)',
    file: 'Biohostels_Modelo_Financiero.xlsx',
    desc: 'Modelo financiero con cap table, uso de fondos del ángel, punto de equilibrio, crowdfunding y revalorización. Fuente de las visualizaciones web del Cap. 25.',
    tag: 'XLSX',
    color: '#f59e0b',
  },
  {
    href: '/documents/biohostels/Realidad_Proyecto_Biohostels.pdf',
    name: 'Realidad Proyecto Biohostels (Diagnóstico CFA)',
    file: 'Realidad_Proyecto_Biohostels.pdf',
    desc: 'Diagnóstico anexo: valuación realista $1,5M–$3M USD pre-money, ronda semilla $150k–$300k por 10%–15%, riesgos regulatorios, monetización del terreno, modelo B2B y hoja de ruta 12 meses.',
    tag: 'PDF',
    color: '#f87171',
  },
  {
    href: '/documents/biohostels/Diagnostico_Biohostels.html',
    name: 'Diagnóstico Estratégico Integral (Interactivo)',
    file: 'Diagnostico_Biohostels.html',
    desc: 'Documento fuente del diagnóstico CFA: veredicto, 10 nichos, matriz de riesgos, solución de reestructuración, hoja de ruta 12 meses, equipo y proyecciones ajustadas.',
    tag: 'HTML',
    color: '#4FC8DD',
  },
];

const INDEX = [
  { id: 'descargas', label: 'Descargas', cap: '00' },
  { id: 'resumen', label: 'Resumen Ejecutivo', cap: '01' },
  { id: 'oportunidad', label: 'Oportunidad de Inversión', cap: '02' },
  { id: 'marca', label: 'Identidad de Marca', cap: '03' },
  { id: 'libro', label: 'Libro Maestro', cap: '04' },
  { id: 'modelo', label: 'Modelo de Negocio', cap: '05' },
  { id: 'iot', label: 'Ecosistema IoT', cap: '06' },
  { id: 'dashboard', label: 'Dashboard IoT', cap: '07' },
  { id: 'blockchain', label: 'Blockchain y Transparencia', cap: '08' },
  { id: 'inversion', label: 'Modelo de Inversión', cap: '09' },
  { id: 'retornos', label: 'Retornos y Proyecciones', cap: '10' },
  { id: 'flecho', label: 'El Flecho', cap: '11' },
  { id: 'biocoin', label: 'BioCoin (BIO)', cap: '12' },
  { id: 'legal', label: 'Marco Legal', cap: '13' },
  { id: 'bioquest', label: 'BioQuest · Gamificación', cap: '14' },
  { id: 'roadmap', label: 'Roadmap y Próximos Pasos', cap: '15' },
  { id: 'pm-why', label: 'Plan Maestro 5W · WHY', cap: '16' },
  { id: 'pm-who', label: 'Plan Maestro 5W · WHO', cap: '17' },
  { id: 'pm-where', label: 'Plan Maestro 5W · WHERE', cap: '18' },
  { id: 'pm-what', label: 'Plan Maestro 5W · WHAT', cap: '19' },
  { id: 'pm-when', label: 'Plan Maestro 5W · WHEN', cap: '20' },
  { id: 'pm-how', label: 'Plan Maestro 5W · HOW & HOW MUCH', cap: '21' },
  { id: 'gobernanza', label: 'Estructura Societaria y Gobernanza', cap: '22' },
  { id: 'negocios-nichos', label: 'Negocios y Nichos del Ecosistema', cap: '23' },
  { id: 'estatutos', label: 'Estatutos y Registro Cámara de Comercio', cap: '24' },
  { id: 'modelo-financiero', label: 'Modelo Financiero y Proyección', cap: '25' },
  { id: 'esg-apadrinamiento', label: 'Apadrinamiento Corporativo ESG', cap: '26' },
  { id: 'diagnostico', label: 'Diagnóstico Estratégico', cap: '27' },
];

function DownloadCard({ doc }) {
  return (
    <a
      href={doc.href}
      download
      className="group block min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 hover:bg-white/[0.04] hover:border-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e9fa]"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-mono tracking-wider" style={{ background: doc.color + '22', color: doc.color, border: `1px solid ${doc.color}44` }}>
          {doc.tag}
        </span>
        <span className="shrink-0 text-gray-500 group-hover:text-[#00e9fa] transition-colors" aria-hidden="true">↓</span>
      </div>
      <h3 className="mt-3 text-sm font-semibold text-white leading-snug">{doc.name}</h3>
      <p className="mt-2 text-xs text-gray-500 leading-relaxed">{doc.desc}</p>
      <div className="mt-3 font-mono text-[11px] text-gray-600 break-all">{doc.file}</div>
    </a>
  );
}

export default function BiohostelsDocPage() {
  const [unlocked, setUnlocked] = useState(() => { try { return sessionStorage.getItem('xlerion.biohostal.unlocked') === '1'; } catch { return false; } });
  const [passInput, setPassInput] = useState('');
  const [passErr, setPassErr] = useState(false);
  const { lang } = useLanguage();
  useAnalytics('Biohostels Documentación', 'proyecto');
  usePageSEO({
    title: 'Biohostels · Documentación Completa',
    description: 'Documentación integral de BIOHOSTELS®: ecoturismo regenerativo, 10 negocios/nichos, IoT, blockchain, BioCoin, BioQuest, Plan Maestro 5W, estatutos S.A.S., modelo financiero, ESG y roadmap.',
    path: '/proyectos/biohostels',
  });
  useScrollAnimation({ enabled: true, selector: 'section' });
  const [active, setActive] = useState(INDEX[0].id);

  useEffect(() => {
    const ids = INDEX.map((i) => i.id);
    let ticking = false;
    const pick = () => {
      ticking = false;
      const offset = 140; // header/sticky offset
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top - offset <= 0) current = id;
        else break;
      }
      // if near page bottom, activate last
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = ids[ids.length - 1];
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeLabel = useMemo(() => INDEX.find((i) => i.id === active)?.label || '', [active]);

  if (!unlocked) {
    return (
      <Layout>
        <main className="min-h-screen px-6 py-16 flex items-center justify-center text-white">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase mb-3">Proyecto protegido</p>
            <h1 className="text-2xl font-bold mb-2">BioHostal</h1>
            <p className="text-sm text-white/60 mb-5">Este proyecto solo se abre con contraseña.</p>
            <form onSubmit={(e) => { e.preventDefault(); const ok = passInput.trim() === 'BioHostal2026'; if (ok) { try { sessionStorage.setItem('xlerion.biohostal.unlocked','1'); } catch {} setUnlocked(true); setPassErr(false); } else { setPassErr(true); } }}>
              <input type="password" value={passInput} onChange={(e)=>setPassInput(e.target.value)} placeholder="Contraseña" className="w-full h-11 rounded-lg bg-black/30 border border-white/15 px-3 text-white outline-none focus:border-[#00e9fa]/60" />
              {passErr && <p className="mt-2 text-sm text-red-300">Contraseña incorrecta.</p>}
              <div className="mt-4 flex gap-3">
                <button type="submit" className="h-10 px-4 rounded-lg bg-[#00e9fa] text-[#041018] font-semibold">Entrar</button>
                <Link to="/" className="h-10 px-4 rounded-lg border border-white/15 text-white/80 inline-flex items-center">Volver</Link>
              </div>
            </form>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <Layout>
      <header className="pt-32 pb-12 px-6 md:px-8 max-w-7xl mx-auto w-full border-b border-white/[0.08]">
        <Breadcrumbs items={[{ label: 'Proyectos', href: '/proyectos' }, { label: 'Biohostels · Documentación' }]} />
        <p className="text-[#00e9fa] font-mono text-[11px] uppercase tracking-[0.3em] mb-3">// proyecto_biohostels · documentación_completa</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Biohostels · Terravista</h1>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-4 max-w-3xl">
          BIOHOSTELS® es un ecosistema de ecoturismo regenerativo, PropTech y economía circular que integra hospedaje sostenible, 10 negocios/nichos escalables, IoT para gestión inteligente de recursos, blockchain para trazabilidad y gobernanza, BioCoin como capa de utilidad, BioQuest para engagement ambiental, y un modelo de inversión con gobernanza S.A.S. Esta documentación centraliza la visión estratégica, legal, financiera y operativa del proyecto en micro-secciones navegables, con documentos fuente descargables y visualizaciones financieras interactivas.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {(lang === 'en' ? ['26 micro-sections', '10 business niches', '12 downloadable documents', 'IoT + Blockchain', 'Financial model'] : ['27 micro-secciones', '10 negocios/nichos', '12 documentos descargables', 'IoT + Blockchain', 'Modelo financiero']).map((t) => (
            <span key={t} className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-mono border border-white/[0.1] text-gray-300 bg-white/[0.02]">{t}</span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/proyectos#biohostels" className="xl-btn-secondary">← Volver a Proyectos</Link>
          <a href="#descargas" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#00e9fa]/30 text-[#00e9fa] text-sm font-medium hover:bg-[#00e9fa]/[0.08] transition-colors">Ir a descargas ↓</a>
        </div>
      </header>

      <div className="px-6 md:px-8 max-w-7xl mx-auto w-full">
        <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] gap-8">
          <aside className="hidden lg:block">
            <div className="sticky top-24 py-8 pr-4 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain">
              <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-gray-500 mb-3">Índice</div>
              <nav aria-label={lang === 'en' ? 'Biohostels documentation index' : 'Índice de documentación Biohostels'} className="space-y-1 pr-1">
                {INDEX.map((item) => {
                  const on = active === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${on ? 'bg-[#00e9fa]/[0.1] text-[#00e9fa]' : 'text-gray-400 hover:text-white hover:bg-white/[0.03]'}`}
                    >
                      <span className="font-mono text-[10px] w-5 shrink-0 opacity-70">{item.cap}</span>
                      <span className="truncate">{item.label}</span>
                    </a>
                  );
                })}
              </nav>
              <div className="mt-4 pt-4 border-t border-white/[0.08] text-[11px] text-gray-500">
                Viendo: <span className="text-gray-300">{activeLabel}</span>
              </div>
            </div>
          </aside>

          <main className="min-w-0 pb-20">
            <section id="descargas" className="scroll-mt-28 py-14">
              <p className="text-[#00e9fa] font-mono text-[11px] uppercase tracking-[0.3em] mb-3">Capítulo 00</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Documentos Descargables</h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-4 max-w-3xl">
                Descarga los documentos fuente completos. Cada archivo contiene el detalle extendido del tema indicado; las micro-secciones de abajo resumen e integran todo el contenido.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {DOCS.map((doc) => <DownloadCard key={doc.href} doc={doc} />)}
              </div>
              <div className="mt-4 rounded-xl border border-[#00C9A7]/20 bg-[#00C9A7]/[0.04] p-4 text-sm text-gray-400">
                <strong className="text-[#00C9A7]">Uso:</strong> haz clic en cualquier tarjeta para descargar el documento. Los archivos HTML se pueden abrir en navegador; el PDF es el análisis comparativo de inversión.
              </div>
            </section>

            <ResumenEjecutivo />
            <OportunidadInversion />
            <IdentidadMarca />
            <LibroMaestro />
            <ModeloNegocio />
            <EcosistemaIoT />
            <DashboardIoT />
            <BlockchainTransparencia />
            <ModeloInversion />
            <RetornosProyecciones />
            <ElFlecho />
            <BioCoin />
            <MarcoLegal />
            <BioQuest />
            <Roadmap />
            <PlanMaestroWhy />
            <PlanMaestroWho />
            <PlanMaestroWhere />
            <PlanMaestroWhat />
            <PlanMaestroWhen />
            <PlanMaestroHow />
            <EstructuraSocietariaGobernanza />
            <NegociosNichos />
            <EstatutosCamaraComercio />
            <ModeloFinanciero />
            <ApadrinamientoESG />
            <PartDiagnostico />

            <section className="scroll-mt-28 py-14 border-t border-white/[0.08]">
              <div className="rounded-2xl border border-[#00C9A7]/25 bg-gradient-to-br from-[#0b1712] to-[#081018] p-6 md:p-8">
                <p className="text-[#00C9A7] font-mono text-[11px] uppercase tracking-[0.3em] mb-3">// cierre_documentación</p>
                <h2 className="text-2xl md:text-3xl font-bold text-white">Toda la documentación, en un solo lugar</h2>
                <p className="text-gray-400 mt-3 max-w-3xl text-sm leading-relaxed">
                  Esta página integra los contenidos de los documentos Biohostels en micro-secciones navegables. Para el detalle original completo, descarga los archivos fuente.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {DOCS.map((d) => (
                    <a key={d.href} href={d.href} download className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.12] text-sm text-gray-200 hover:text-white hover:border-[#00e9fa]/40 transition-colors">
                      <span aria-hidden="true">↓</span> {d.tag} · {d.name.length > 42 ? d.name.slice(0, 42) + '…' : d.name}
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </Layout>
  );
}
