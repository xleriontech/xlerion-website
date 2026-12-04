import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BIO, Card, DataTable, DocSection, Kpi, Note, Sub } from './ui';

function useInView(ref) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

function GlowCanvas({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    let raf;
    let t = 0;
    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.max(1, Math.floor(r.width * dpr));
      c.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const draw = () => {
      t += 0.008;
      const w = c.clientWidth;
      const h = c.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(4,10,16,0.35)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(0,233,250,0.07)';
      ctx.lineWidth = 1;
      const grid = 28;
      for (let x = 0; x < w; x += grid) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += grid) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      for (let i = 0; i < 3; i++) {
        const x = w * (0.2 + i * 0.3) + Math.sin(t + i) * w * 0.08;
        const y = h * (0.3 + i * 0.2) + Math.cos(t * 0.8 + i) * h * 0.08;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 120 + i * 30);
        g.addColorStop(0, i === 1 ? 'rgba(212,163,115,0.12)' : 'rgba(0,233,250,0.10)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
}

function NeonBarChart({ title, items, valueKey = 'value', labelKey = 'label', colorKey = 'color', format = (v) => v, suffix = '' }) {
  const ref = useRef(null);
  const on = useInView(ref);
  const max = Math.max(...items.map((i) => i[valueKey]), 1);
  return (
    <div ref={ref} className="relative rounded-xl border border-white/[0.08] bg-[#071018]/80 overflow-hidden">
      <GlowCanvas />
      <div className="relative p-4 sm:p-5">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00e9fa]/80 mb-4">{title}</div>
        <div className="space-y-3">
          {items.map((it, idx) => {
            const pct = (it[valueKey] / max) * 100;
            const c = it[colorKey] || BIO.teal;
            return (
              <div key={it[labelKey]}>
                <div className="flex justify-between gap-3 text-xs mb-1">
                  <span className="text-gray-300 leading-snug break-words">{it[labelKey]}</span>
                  <span className="font-mono shrink-0" style={{ color: c }}>{format(it[valueKey])}{suffix}</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-[1200ms] ease-out" style={{ width: on ? `${pct}%` : '0%', background: `linear-gradient(90deg, ${c}88, ${c})`, boxShadow: `0 0 18px ${c}55`, transitionDelay: `${idx * 70}ms` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DonutChart({ title, items, format = (v) => v }) {
  const ref = useRef(null);
  const on = useInView(ref);
  const total = items.reduce((s, i) => s + i.value, 0) || 1;
  const size = 220;
  const r = 78;
  const c = 2 * Math.PI * r;
  let acc = 0;
  const segs = items.map((it) => {
    const frac = it.value / total;
    const dash = frac * c;
    const off = -acc * c;
    acc += frac;
    return { ...it, frac, dash, off };
  });
  return (
    <div ref={ref} className="relative rounded-xl border border-white/[0.08] bg-[#071018]/80 overflow-hidden">
      <GlowCanvas />
      <div className="relative p-4 sm:p-5">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00e9fa]/80 mb-4">{title}</div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative shrink-0" style={{ width: size, height: size }}>
            <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
              <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="18" />
              {segs.map((s, i) => (
                <circle key={s.label} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth="18" strokeLinecap="butt"
                  strokeDasharray={`${on ? s.dash : 0} ${c}`} strokeDashoffset={s.off}
                  style={{ transition: 'stroke-dasharray 1200ms ease-out', transitionDelay: `${i * 80}ms`, filter: `drop-shadow(0 0 6px ${s.color}66)` }} />
              ))}
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Total</div>
                <div className="text-white font-bold text-lg">{format(total)}</div>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-2 w-full">
            {segs.map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }} />
                  <span className="text-gray-300 leading-snug break-words">{s.label}</span>
                </div>
                <span className="font-mono text-gray-400 shrink-0">{format(s.value)} <span className="text-gray-600">({Math.round(s.frac * 100)}%)</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LineChart({ title, series, labels, format = (v) => v }) {
  const ref = useRef(null);
  const on = useInView(ref);
  const W = 720; const H = 280; const P = { l: 52, r: 20, t: 20, b: 36 };
  const all = series.flatMap((s) => s.data);
  const max = Math.max(...all, 1);
  const min = Math.min(0, ...all);
  const x = (i) => P.l + (i / Math.max(labels.length - 1, 1)) * (W - P.l - P.r);
  const y = (v) => P.t + (1 - (v - min) / (max - min || 1)) * (H - P.t - P.b);
  const path = (data) => data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const area = (data) => `${path(data)} L ${x(data.length - 1).toFixed(1)} ${y(min).toFixed(1)} L ${x(0).toFixed(1)} ${y(min).toFixed(1)} Z`;
  const ticks = 4;
  return (
    <div ref={ref} className="relative rounded-xl border border-white/[0.08] bg-[#071018]/80 overflow-hidden">
      <GlowCanvas />
      <div className="relative p-4 sm:p-5">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00e9fa]/80 mb-2">{title}</div>
        <div className="flex flex-wrap gap-3 mb-2">
          {series.map((s) => (
            <div key={s.name} className="flex items-center gap-2 text-xs text-gray-300">
              <span className="w-3 h-1.5 rounded-full" style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }} />{s.name}
            </div>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
          {Array.from({ length: ticks + 1 }).map((_, i) => {
            const v = min + (i / ticks) * (max - min);
            const yy = y(v);
            return <g key={i}><line x1={P.l} x2={W - P.r} y1={yy} y2={yy} stroke="rgba(255,255,255,0.06)" /><text x={P.l - 8} y={yy + 4} textAnchor="end" fontSize="10" fill="rgba(255,255,255,0.35)">{format(v)}</text></g>;
          })}
          {labels.map((l, i) => <text key={l} x={x(i)} y={H - 10} textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.45)">{l}</text>)}
          {series.map((s) => <path key={s.name + 'a'} d={area(s.data)} fill={s.color} opacity={on ? 0.10 : 0} style={{ transition: 'opacity 1s ease' }} />)}
          {series.map((s) => <path key={s.name} d={path(s.data)} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${s.color}88)`, strokeDasharray: 2000, strokeDashoffset: on ? 0 : 2000, transition: 'stroke-dashoffset 1.4s ease' }} />)}
          {on && series.map((s) => s.data.map((v, i) => <circle key={s.name + i} cx={x(i)} cy={y(v)} r="3.5" fill="#071018" stroke={s.color} strokeWidth="2" />))}
        </svg>
      </div>
    </div>
  );
}

export function ModeloFinanciero() {
  const { lang } = useLanguage();
  const fmtCOP = (n) => {
    if (Math.abs(n) >= 1000000000) return `$${(n / 1000000000).toFixed(1)}B`;
    if (Math.abs(n) >= 1000000) return `$${(n / 1000000).toFixed(0)}M`;
    if (Math.abs(n) >= 1000) return `$${(n / 1000).toFixed(0)}K`;
    return `$${n}`;
  };
  const fmtUSD = (n) => {
    if (Math.abs(n) >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
    if (Math.abs(n) >= 1000) return `$${(n / 1000).toFixed(0)}K`;
    return `$${n}`;
  };

  const capTable = [
    { label: 'Nazareth Luna (idea/Master Plan)', value: 625000, color: '#00C9A7' },
    { label: 'XLERION / Miguel Rodríguez & Juliette González Torres (tech/estrategia)', value: 625000, color: '#00e9fa' },
    { label: 'Rodrigo Peláez / PRAKTIKAL (predio)', value: 625000, color: '#D4A373' },
    { label: 'Ángel Inversionista (capital)', value: 625000, color: '#f59e0b' },
  ];
  const usoFondos = [
    { label: 'Compensación fundadores (9 meses)', value: 50000000, color: '#00C9A7' },
    { label: '1ª unidad Biovillage', value: 50000000, color: '#00e9fa' },
    { label: 'Arriendo opción compra Candelaria', value: 50000000, color: '#60a5fa' },
    { label: 'Adecuaciones/dotación Candelaria', value: 50000000, color: '#818cf8' },
    { label: 'Servicios públicos anticipados (6m)', value: 50000000, color: '#a78bfa' },
    { label: 'Nómina Candelaria/oficina (6m)', value: 50000000, color: '#f472b6' },
    { label: 'Capital trabajo insumos Km 0', value: 25000000, color: '#D4A373' },
    { label: 'Publicidad y lanzamiento', value: 25000000, color: '#fb923c' },
    { label: 'Colchón imprevistos', value: 50000000, color: '#ef4444' },
  ];
  const equilibrio = [
    { label: 'Arriendo / amortización Candelaria', value: 10000000, color: '#00C9A7' },
    { label: 'Servicios y conectividad', value: 10000000, color: '#00e9fa' },
    { label: 'Gastos operativos, insumos, publicidad', value: 10000000, color: '#D4A373' },
    { label: 'Salarios directivos (CEO + VP)', value: 10000000, color: '#a78bfa' },
    { label: 'Nómina operativa (5 personas)', value: 10000000, color: '#f59e0b' },
  ];
  const crowdfunding = [
    { label: 'Lote 1 (500 inv. × $200)', value: 100000, color: '#00C9A7' },
    { label: 'Lote 2 (500 inv. × $250)', value: 125000, color: '#00e9fa' },
    { label: 'Lote 3 (500 inv. × $300)', value: 150000, color: '#60a5fa' },
    { label: 'Lote 4 (500 inv. × $350)', value: 175000, color: '#D4A373' },
    { label: 'Lote 5 (500 inv. × $400)', value: 200000, color: '#f59e0b' },
  ];

  return (
    <DocSection
      id="modelo-financiero"
      cap="Capítulo 25"
      title="Modelo Financiero y Proyección"
      lead="Visualización del modelo financiero de BIOHOSTELS® S.A.S. basado en el documento `modelo_financiero_biohostels.xlsx`: cap table, uso de fondos del ángel, punto de equilibrio, crowdfunding y revalorización. Las cifras son proyecciones de planeación y deben validarse antes de uso legal/inversión."
    >
      <Note title="Fuente:">Datos extraídos de <code className="text-[#00e9fa]">modelo_financiero_biohostels.xlsx</code> (5 hojas: Resumen Ejecutivo, Cap Table &amp; Valoración, Uso Fondos Ángel $400M, Punto de Equilibrio, Crowdfunding &amp; Revalorización). Visualizaciones renderizadas en web con Canvas/SVG animado (estilo futurista).</Note>
      <Note title="Ajuste según Realidad Proyecto Biohostels.pdf (anexo):">Diagnóstico CFA: valuación $37,5M USD sin ARR/MVP transaccional es inviable; valuación realista pre-money $1,5M–$3M USD. Ronda semilla sugerida $150k–$300k USD por 10%–15%. Estado real: 80% plataforma (Xlerion), $0 caja, terreno $120M COP ilíquido (Rodrigo Peláez), 4 socios al 25% (Nazareth, Xlerion, Rodrigo, Ángel). Prioridad: formalización legal, monetizar terreno (JV glamping), B2B SaaS/Red Gold 10, evitar crowdfunding no regulado (riesgo Superfinanciera).</Note>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi value="$2.500M" label="Valuación pre-money" hint="COP · Fase 0" />
        <Kpi value="2.500.000" label="Acciones totales" hint="Fase 0" color={BIO.info} />
        <Kpi value="$625M" label="Inyección Ángel" hint="COP total" color={BIO.accent} />
        <Kpi value="$50M/mes" label="Punto de equilibrio" hint="COP operativo" color={BIO.teal} />
      </div>

      <Sub iconName="chart" title="Cap Table inicial (Fase 0)">
        <div className="grid lg:grid-cols-2 gap-4">
          <DonutChart title="Distribución accionaria · 2.500.000 acciones" items={capTable} format={(n) => `${(n / 1000).toFixed(0)}K`} />
          <NeonBarChart title="Aportes / valuación por socio (COP)" items={[
            { label: 'Nazareth Luna', value: 830000000, color: '#00C9A7' },
            { label: 'XLERION / Miguel Rodríguez & Juliette González Torres', value: 830000000, color: '#00e9fa' },
            { label: 'Rodrigo Peláez / PRAKTIKAL', value: 840000000, color: '#D4A373' },
            { label: 'Ángel Inversionista', value: 625000000, color: '#f59e0b' },
          ]} format={fmtCOP} />
        </div>
        <div className="mt-4">
          <DataTable head={['Socio / Inversionista', 'Rol / Aporte', 'Valuación (COP)', 'Acciones', '%', 'Efectivo']} rows={[
            ['Nazareth Luna', 'Idea, Master Plan y desarrollo concepto', '$830.000.000', '625.000', '25%', '$0'],
            ['XLERION (Miguel Rodríguez & Juliette González Torres)', 'Arquitectura tecnológica, software RAG y estrategia de negocio', '$830.000.000', '625.000', '25%', '$0'],
            ['Rodrigo Peláez (Rod Pel)', 'Aporte predio Tropical Biohostel (Nocaima)', '$840.000.000', '625.000', '25%', '$0'],
            ['Ángel Inversionista', 'Capital de trabajo y compra 50% Nocaima', '$625.000.000', '625.000', '25%', '$625.000.000'],
          ]} />
        </div>
      </Sub>

      <Sub iconName="money" title="Uso de fondos del Ángel ($400M COP)">
        <div className="grid lg:grid-cols-2 gap-4">
          <DonutChart title="Distribución de $400.000.000 COP" items={usoFondos} format={fmtCOP} />
          <NeonBarChart title="Partidas presupuestales (COP)" items={usoFondos} format={fmtCOP} />
        </div>
      </Sub>

      <Sub iconName="gauge" title="Punto de equilibrio operativo mensual">
        <div className="grid lg:grid-cols-2 gap-4">
          <DonutChart title="$50.000.000 COP / mes" items={equilibrio} format={fmtCOP} />
          <Card>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00e9fa]/80 mb-3">Nómina operativa ($10M COP)</div>
            <DataTable head={['Cargo', 'Contrato', 'Cant.', 'Unitario', 'Total']} rows={[
              ['Recepción y central de reservas', 'Practicante SENA / medio mínimo + prest.', '1', '$1.700.000', '$1.700.000'],
              ['Aseo y limpieza general', 'Planta completa + prestaciones', '1', '$3.000.000', '$3.000.000'],
              ['Toderos / meseros / baristas / tienda', 'Aprendices SENA (medio mínimo c/u)', '2', '$850.000', '$1.700.000'],
              ['Cocina principal', 'Planta completa + prestaciones', '1', '$3.000.000', '$3.000.000'],
              ['Total nómina operativa', '', '5', '', '$9.400.000'],
            ]} />
            <p className="text-xs text-gray-500 mt-2">Fuente indica $10M COP asignados a nómina operativa; el desglose detallado suma $9.4M COP (diferencia puede corresponder a provisiones/ajustes).</p>
          </Card>
        </div>
      </Sub>

      <Sub iconName="rocket" title="Crowdfunding y revalorización">
        <div className="grid lg:grid-cols-2 gap-4">
          <NeonBarChart title="Recaudo por lote (USD) · Fase 1 Candelaria" items={crowdfunding} format={fmtUSD} />
          <LineChart
            title="Trayectoria de valuación (USD)"
            labels={['Fase 0', 'Fase 1', 'Fase 2']}
            format={(v) => `$${v}M`}
            series={[{ name: 'Valuación', color: '#00e9fa', data: [0.625, 24, 50] }]}
          />
        </div>
        <div className="mt-4">
          <DataTable head={['Lote', 'Inversionistas', 'Paquete (USD)', 'Equity', 'Lifetime', 'Kit', 'Recaudo']} rows={[
            ['Lote 1', '500', '$200', '$100', '$100', '$40', '$100.000'],
            ['Lote 2', '500', '$250', '$100', '$100', '$40', '$125.000'],
            ['Lote 3', '500', '$300', '$100', '$100', '$40', '$150.000'],
            ['Lote 4', '500', '$350', '$100', '$100', '$40', '$175.000'],
            ['Lote 5', '500', '$400', '$100', '$100', '$40', '$200.000'],
            ['Total', '2.500', '', '$250.000', '$250.000', '$100.000', '$750.000'],
          ]} />
        </div>
        <div className="mt-4 grid sm:grid-cols-3 gap-3">
          <Card tone="teal"><div className="text-[10px] font-mono text-[#00C9A7] uppercase tracking-wider">Compra Candelaria</div><div className="text-xl font-bold text-white mt-1">$600.000 USD</div><div className="text-xs text-gray-400 mt-1">≈ $2.400M COP (TRM $4.000)</div></Card>
          <Card tone="accent"><div className="text-[10px] font-mono text-[#D4A373] uppercase tracking-wider">Biovillage (4 proyectos)</div><div className="text-xl font-bold text-white mt-1">$100.000 USD</div><div className="text-xs text-gray-400 mt-1">≈ $400M COP para desarrollo secuencial</div></Card>
          <Card><div className="text-[10px] font-mono text-[#00e9fa] uppercase tracking-wider">Reserva expansión</div><div className="text-xl font-bold text-white mt-1">$50.000 USD</div><div className="text-xs text-gray-400 mt-1">Santa Marta &amp; LATAM</div></Card>
        </div>
      </Sub>

      <Note title="Nota de coherencia financiera:">Existen escenarios con cifras diferentes en los documentos fuente (ej. 2.500.000 vs 3.000.000 acciones; $2.500M vs $3.000M COP; valuaciones $24M/$37.5M/$50M/$100M USD según fase/supuesto). Esta sección representa el modelo del Excel adjunto; los escenarios alternos se mantienen en Cap. 22 y documentos descargables para comparación. Antes de uso legal o de inversión, consolidar en un modelo financiero único auditado.</Note>
    </DocSection>
  );
}
