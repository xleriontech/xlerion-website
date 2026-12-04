import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BIO, Bullets, Card, Chip, DataTable, DocSection, Kpi, Note, Step, Sub } from './ui';

function useInView(ref) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return on;
}

function RiskBar({ label, value, color, desc }) {
  const ref = useRef(null);
  const on = useInView(ref);
  return (
    <div ref={ref} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <div className="text-sm font-semibold text-white">{label}</div>
          {desc && <p className="text-xs text-gray-500 mt-1 leading-relaxed">{desc}</p>}
        </div>
        <span className="text-sm font-mono font-bold shrink-0" style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
        <div className="h-full rounded-full transition-all duration-[1200ms] ease-out" style={{ width: on ? `${value}%` : '0%', background: color }} />
      </div>
    </div>
  );
}

function ProjectionChart() {
  const ref = useRef(null);
  const on = useInView(ref);
  const w = 760, h = 320, pad = { l: 52, r: 20, t: 20, b: 36 };
  const years = ['2027', '2028', '2029', '2030', '2031'];
  const original = [5260, 45000, 98000, 180000, 281156];
  const ajustado = [5260, 18500, 42000, 78000, 125000];
  const max = 300000;
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const groupW = innerW / years.length;
  const barW = groupW * 0.28;
  const y = (v) => pad.t + innerH - (v / max) * innerH;
  const ticks = [0, 75000, 150000, 225000, 300000];
  return (
    <div ref={ref} className="rounded-xl border border-white/[0.08] bg-[#0b1018] p-4 overflow-x-auto">
      <div className="flex flex-wrap gap-4 mb-3 text-xs">
        <span className="inline-flex items-center gap-2 text-gray-300"><span className="w-3 h-3 rounded-sm bg-[#ef4444]/60" />Escenario original (inviable)</span>
        <span className="inline-flex items-center gap-2 text-gray-300"><span className="w-3 h-3 rounded-sm bg-[#00C9A7]" />Escenario ajustado (realista)</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[560px] h-auto">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,0.08)" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#6b7280">${t / 1000}B</text>
          </g>
        ))}
        {years.map((yr, i) => {
          const cx = pad.l + i * groupW + groupW / 2;
          const oH = on ? (original[i] / max) * innerH : 0;
          const aH = on ? (ajustado[i] / max) * innerH : 0;
          return (
            <g key={yr}>
              <rect x={cx - barW - 2} y={pad.t + innerH - oH} width={barW} height={oH} fill="rgba(239,68,68,0.45)" stroke="rgba(239,68,68,0.8)" rx="4" style={{ transition: 'all 1s ease' }} />
              <rect x={cx + 2} y={pad.t + innerH - aH} width={barW} height={aH} fill="rgba(0,201,167,0.7)" stroke="#00C9A7" rx="4" style={{ transition: 'all 1s ease 0.1s' }} />
              <text x={cx} y={h - 12} textAnchor="middle" fontSize="11" fill="#9ca3af">{yr}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const NICHOS = [
  { n: 1, icon: '🏨', title: 'Hospitality B2B/B2C', desc: 'Modelo Triple Tier (Free 15%, Gold 8%, Emerald 0%). 1.024 biohostels + 320 urbanos + 320 casas.' },
  { n: 2, icon: '🏛️', title: 'PropTech Inmobiliario', desc: 'Hubs Patrimoniales (Casa Candelaria) y BioVillages fraccionados (Nocaima).' },
  { n: 3, icon: '📡', title: 'IoT y Recursos', desc: 'Sensores, edge computing, soberanía fotovoltaica y PTAR microbianas. Xlerion líder.' },
  { n: 4, icon: '⛓️', title: 'Blockchain Gov.', desc: 'Smart contracts, liquidación automática, penalizaciones por incumplimiento de Sellos BIO.' },
  { n: 5, icon: '💳', title: 'Fintech Rural', desc: 'Wava + Bre-B, Split Checkout, inclusión financiera sin datáfonos tradicionales.' },
  { n: 6, icon: '🛒', title: 'Marketplace Local', desc: 'Take rate 10% en restaurantes, comedores y talleres artesanales del Libro Maestro.' },
  { n: 7, icon: '🌱', title: 'E-Commerce Km 0', desc: 'Carrito bifurcado: Colección Impacto Local (15%) y Corporativa Eco-Merchandising (45%).' },
  { n: 8, icon: '🥾', title: 'Rutas de Aventura', desc: '320 guías SENA/RNT, comisión 10%. Rutas Ancestral Boyacá, Inmersión Caribe BIO.' },
  { n: 9, icon: '🎮', title: 'BioClub & BioQuest', desc: 'Membresía BioTraveller Club + Founders Club (crowdfunding de equity regulado).' },
  { n: 10, icon: '📋', title: 'Consultoría ESG', desc: 'Auditoría NTC 6503, 22 Sellos BIO. Diagnósticos técnicos ejecutados por Xlerion.' },
];

const RIESGOS = [
  { titulo: 'Riesgo de Ejecución y Valoración', nivel: 95, color: '#ef4444', desc: 'Saltar de $0.7M USD a $37.5M USD en 9 meses implica un múltiplo de 50x. Estadísticamente poco común sin MVP validado.' },
  { titulo: 'Riesgo Regulatorio (Superfinanciera)', nivel: 90, color: '#ef4444', desc: 'Emisión de micro-acciones sin plataforma autorizada es delito de captación ilegal en Colombia.' },
  { titulo: 'Dependencia de Sponsors ESG', nivel: 75, color: '#f59e0b', desc: 'Ciclos de venta B2B corporativa suelen superar los 9 meses. Competencia alta por fondos ESG.' },
  { titulo: 'Riesgo Tecnológico', nivel: 70, color: '#f59e0b', desc: 'Integración Bre-B, iCal con OTAs y smart contracts requiere ejecución impecable.' },
  { titulo: 'Sensibilidad Macroeconómica', nivel: 65, color: '#f59e0b', desc: 'Turismo cíclico. Margen EBITDA 58% proyectado deja poco margen para errores.' },
  { titulo: 'Parálisis Societaria', nivel: 60, color: '#f59e0b', desc: 'Cuatro socios al 25% sin líder mayoritario puede generar bloqueos decisionales.' },
];

const FASES = [
  { n: 'FASE 1', time: 'Meses 1-2', title: 'Blindaje Legal y Activos', items: ['Constituir S.A.S. en Cámara de Comercio', 'Formalizar aporte de Xlerion (Miguel + Juliette) con cesión de IP', 'Avalúo comercial independiente del terreno de Rodrigo', 'Registro de marca BIOHOSTELS® ante SIC'], color: BIO.teal },
  { n: 'FASE 2', time: 'Meses 2-4', title: 'Último 20% + Flujo de Caja', items: ['Xlerion: Motor de Reservas + Split Checkout Wava/Bre-B', 'Rodrigo: Joint-Venture Glamping en terreno Nocaima', 'Meta: $5M-$10M COP/mes para servidores y legal'], color: '#60a5fa' },
  { n: 'FASE 3', time: 'Meses 4-6', title: 'Tracción B2B "Red Gold 10"', items: ['Seleccionar 10 hoteles rurales de alta calidad', 'Integración iCal + cobro $3M COP por implementación', 'Resultado: $30M COP en caja = 3-4 meses de OPEX'], color: BIO.accent },
  { n: 'FASE 4', time: 'Meses 6-9', title: 'Ronda Semilla "Smart Money"', items: ['Data Room con estados financieros reales + código auditado', 'Levantar $200K USD por 10% (Pre-Money $1.8M USD)', 'Target: 1-2 ángeles estratégicos (fondos de impacto)'], color: '#a78bfa' },
  { n: 'FASE 5', time: 'Meses 9-12', title: 'Apadrinamiento ESG Corporativo', items: ['Xlerion despliega sensores IoT + 22 Sellos BIO', 'Métricas de impacto auditadas (agua, energía, CO₂)', 'Venta de contratos trilaterales a Terpel/Ecopetrol'], color: '#f472b6' },
];

export default function PartDiagnostico() {
  const { lang } = useLanguage();
  const [tab, setTab] = useState('diagnostico');
  const tabs = [
    { id: 'diagnostico', label: 'Diagnóstico' },
    { id: 'nichos', label: '10 Nichos' },
    { id: 'riesgos', label: 'Riesgos' },
    { id: 'solucion', label: 'Solución' },
    { id: 'ruta', label: 'Hoja de Ruta' },
    { id: 'equipo', label: 'Equipo' },
    { id: 'proyecciones', label: 'Proyecciones' },
  ];

  return (
    <DocSection id="diagnostico" cap="Capítulo 27" title="Diagnóstico Estratégico Integral" lead="Análisis CFA de realidad del proyecto: veredicto, riesgos, ajustes de viabilidad, hoja de ruta y proyecciones. Contenido basado en el documento Diagnóstico Biohostels, adaptado al estilo Xlerion.">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Kpi value="$3.000M" label="Capital Social" hint="COP" />
        <Kpi value="80%" label="Plataforma Xlerion" hint="Avance tech" color={BIO.teal} />
        <Kpi value="$0" label="Caja Operativa" hint="Estado actual" color={BIO.danger} />
        <Kpi value="10" label="Nichos de Ingreso" hint="Arquitectura" color={BIO.accent} />
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-3 py-2 rounded-lg text-xs font-mono uppercase tracking-wider border transition-colors ${tab === t.id ? 'bg-[#00e9fa]/15 border-[#00e9fa]/40 text-[#00e9fa]' : 'bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'diagnostico' && (
        <div className="space-y-6">
          <Card tone="danger">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 font-bold shrink-0">!</div>
              <div>
                <h4 className="font-semibold text-red-400">Veredicto del Analista CFA</h4>
                <p className="text-sm text-gray-300 leading-relaxed mt-2">La tesis de negocio es <strong className="text-[#00C9A7]">altamente viable</strong> y alineada con megatendencias globales, pero el plan de ejecución financiera actual —saltar de $0 en caja a una valuación de <strong className="text-red-400">$37.5M USD en 9 meses</strong>— es <strong className="text-red-400">inviable, ilegal en su forma actual de crowdfunding no regulado y operacionalmente suicida</strong>.</p>
                <p className="text-sm text-gray-400 mt-2">Están en el "Valle de la Muerte": activos ilíquidos (tecnología al 80% y un terreno) pero <strong className="text-white">cero liquidez (cash)</strong> para pagar el OPEX necesario para terminar el 20% restante y salir al mercado.</p>
              </div>
            </div>
          </Card>
          <div className="grid md:grid-cols-2 gap-4">
            <Card><div className="text-2xl mb-2">⚙️</div><h4 className="font-semibold text-white">El 80% no es el 100%</h4><p className="text-sm text-gray-400 mt-2 leading-relaxed">En Fintech/PropTech, el último 20% (pasarelas de pago, APIs con OTAs, seguridad, normativas Bre-B) consume el 70% del presupuesto y tiempo.</p></Card>
            <Card><div className="text-2xl mb-2">🏞️</div><h4 className="font-semibold text-white">El terreno de $120M COP</h4><p className="text-sm text-gray-400 mt-2 leading-relaxed">No paga nómina, servidores AWS ni marketing. Si no genera flujo de caja desde el día 1, se convierte en pasivo.</p></Card>
            <Card><div className="text-2xl mb-2">⚖️</div><h4 className="font-semibold text-white">Riesgo Regulatorio</h4><p className="text-sm text-gray-400 mt-2 leading-relaxed">Vender "micro-acciones" por redes sociales sin plataforma autorizada (como a2censo de la BVC) es delito de captación ilegal en Colombia.</p></Card>
            <Card><div className="text-2xl mb-2">📉</div><h4 className="font-semibold text-white">Valuación $37.5M USD</h4><p className="text-sm text-gray-400 mt-2 leading-relaxed">Ningún fondo VC serio valorará una S.A.S. en $37.5M USD sin ingresos recurrentes (ARR), sin MVP transaccional y sin tracción comprobada.</p></Card>
          </div>
        </div>
      )}

      {tab === 'nichos' && (
        <div className="grid md:grid-cols-2 gap-4">
          {NICHOS.map((n) => (
            <Card key={n.n} className="hover:border-[#00e9fa]/30 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="text-2xl" aria-hidden="true">{n.icon}</div>
                <Chip color={BIO.teal}>Nicho {n.n}</Chip>
              </div>
              <h4 className="font-semibold text-white">{n.title}</h4>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">{n.desc}</p>
            </Card>
          ))}
        </div>
      )}

      {tab === 'riesgos' && (
        <div className="space-y-3">
          {RIESGOS.map((r) => <RiskBar key={r.titulo} label={r.titulo} value={r.nivel} color={r.color} desc={r.desc} />)}
        </div>
      )}

      {tab === 'solucion' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Card tone="teal"><div className="text-2xl mb-2">🎯</div><h4 className="font-semibold text-white">Ajuste 1: Valuación Real</h4><p className="text-sm text-gray-400 mt-2">Valuación real hoy: <strong className="text-white">$1.5M–$3M USD</strong> pre-money. Ronda semilla: $150K–$300K USD por 10–15%.</p></Card>
            <Card tone="teal"><div className="text-2xl mb-2">🏕️</div><h4 className="font-semibold text-white">Ajuste 2: Joint-Venture</h4><p className="text-sm text-gray-400 mt-2">El terreno de $120M debe arrendarse o estructurarse como JV con operador de Glamping. Meta: flujo de caja desde Mes 2.</p></Card>
            <Card tone="teal"><div className="text-2xl mb-2">🏢</div><h4 className="font-semibold text-white">Ajuste 3: B2B First</h4><p className="text-sm text-gray-400 mt-2">Lanzar SaaS para hoteles rurales existentes, cobrando implementación por adelantado antes del marketplace B2C.</p></Card>
          </div>
          <Card>
            <h4 className="font-semibold text-white mb-4">Los 3 pilares de la solución</h4>
            <div className="space-y-4">
              <Step n={1} title="Blindaje Legal y Activos" meta="Pilar 1"><p className="text-sm text-gray-400">Constituir S.A.S., formalizar aporte de industria de Xlerion mediante cesión de IP y código fuente, avalúo independiente del terreno, registro de marca ante SIC.</p></Step>
              <Step n={2} title="Monetización Inmediata" meta="Pilar 2"><p className="text-sm text-gray-400">Xlerion enfoca el último 20% en Motor de Reservas + Split Checkout Wava/Bre-B. Rodrigo cierra Joint-Venture del terreno para generar $5M–$10M COP/mes.</p></Step>
              <Step n={3} title="Tracción B2B 'Red Gold 10'" meta="Pilar 3"><p className="text-sm text-gray-400">10 hoteles rurales seleccionados × $3M COP de tarifa de implementación = $30M COP en caja. Cubre OPEX de 3-4 meses y valida disposición a pagar.</p></Step>
            </div>
          </Card>
        </div>
      )}

      {tab === 'ruta' && (
        <div className="space-y-4">
          {FASES.map((f) => (
            <Card key={f.n}>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Chip color={f.color}>{f.n}</Chip>
                <span className="text-xs font-mono text-gray-500">{f.time}</span>
              </div>
              <h4 className="font-semibold text-white mb-3">{f.title}</h4>
              <Bullets items={f.items} color={f.color} />
            </Card>
          ))}
        </div>
      )}

      {tab === 'equipo' && (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card tone="teal">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00C9A7] to-[#4FC8DD] flex items-center justify-center mb-4 text-lg font-bold text-[#081018]">MR</div>
              <h4 className="text-lg font-semibold text-white">Miguel Rodríguez</h4>
              <div className="text-sm text-[#00C9A7] mb-3">Co-fundador · CTO Xlerion</div>
              <p className="text-sm text-gray-400 leading-relaxed mb-3">Arquitectura de software, desarrollo backend, integración de pasarelas de pago y sistemas de gobernanza blockchain.</p>
              <Bullets items={['Plataforma BIOHOSTELS® 80% desarrollada', 'Smart Contracts y Split Checkout', 'Aporte de industria: $1.000M COP']} />
            </Card>
            <Card tone="accent">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4A373] to-[#f59e0b] flex items-center justify-center mb-4 text-lg font-bold text-[#081018]">JG</div>
              <h4 className="text-lg font-semibold text-white">Juliette González Torres</h4>
              <div className="text-sm text-[#D4A373] mb-3">Co-fundadora · Lead Engineer Xlerion</div>
              <p className="text-sm text-gray-400 leading-relaxed mb-3">Ingeniería IoT, sensores para gestión de recursos, arquitectura de datos y monitoreo de los 22 Sellos BIO en tiempo real.</p>
              <Bullets items={['IoT y edge computing para Biohostels', 'Auditoría técnica NTC 6503', 'Aporte de industria: $1.000M COP']} />
            </Card>
          </div>
          <Note title="Protección del aporte tecnológico:">Xlerion asume riesgo de oportunidad alto al desarrollar el 80% sin remuneración en efectivo. Recomendación: estipular en el contrato de aporte de industria que, en la primera ronda de capital, se destine un porcentaje obligatorio (15%) a capitalización de Xlerion o bono de éxito (Success Fee) por finalización de la plataforma.</Note>
        </div>
      )}

      {tab === 'proyecciones' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <Card tone="danger">
              <h4 className="font-semibold text-red-400 mb-3">Plan Original (Inviable)</h4>
              <DataTable head={['Concepto', 'Plan original']} rows={[['Valuación 9 meses', '$37.5M USD'], ['Crowdfunding', 'Ilegal sin BVC'], ['Expansión 2028', '$100M+ USD'], ['EBITDA 2031', '58% (irreal)']]} />
            </Card>
            <Card tone="teal">
              <h4 className="font-semibold text-[#00C9A7] mb-3">Plan Ajustado (Viable)</h4>
              <DataTable head={['Concepto', 'Plan ajustado']} rows={[['Valuación 9 meses', '$1.8M – $3M USD'], ['Ronda semilla', '$200K USD (legal)'], ['Expansión 2028', 'LATAM controlada'], ['EBITDA 2031', '25-35% (realista)']]} />
            </Card>
          </div>
          <Sub iconName="chart" title="Proyección de ingresos (Miles COP)" hint="Interactivo">
            <ProjectionChart />
          </Sub>
          <Note title="Conclusión profesional:">BIOHOSTELS® S.A.S. <strong className="text-[#00C9A7]">sí es viable</strong>, pero <strong className="text-red-400">no bajo el plan financiero actual</strong>. Debe operar como startup en etapa semilla que valida su unidad económica básica. El terreno de $120M y la tecnología de Xlerion (Miguel + Juliette) son excelentes palancas, pero requieren capital de trabajo inteligente y tracción real B2B antes de crowdfunding masivo o expansión inmobiliaria.</Note>
        </div>
      )}

      <div className="mt-2 text-xs text-gray-500">
        Fuente: <a href="/documents/biohostels/Diagnostico_Biohostels.html" className="text-[#00e9fa] hover:underline" download>Diagnostico_Biohostels.html</a> (documento original) · Adaptado al diseño Xlerion.
      </div>
    </DocSection>
  );
}
