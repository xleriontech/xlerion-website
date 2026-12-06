import React, { useState, useCallback, useEffect, useMemo } from 'react';

import ParticlesBackground from './components/ParticlesBackground';
import PrivacyModal from './components/PrivacyModal';
import TechCursor from './components/TechCursor';
import BootScreen from './components/BootScreen';
import { useAnalytics } from './hooks/useAnalytics';
import usePageSEO from './hooks/usePageSEO';
import { useLanguage } from './context/LanguageContext';

import SolucionesSection from './sections/SolucionesSection';
import InstitutionalSection from './sections/InstitutionalSection';
import CasosExitoSection from './sections/CasosExitoSection';
import ImpactRoiSection from './sections/ImpactRoiSection';
import TechStackSecuritySection from './sections/TechStackSecuritySection';
import FounderLeadershipSection from './sections/FounderLeadershipSection';
import ContactPoCSection from './sections/ContactPoCSection';

const APP_DEFS = [
  { id: 'home', icon: 'home', es: 'Inicio', en: 'Home' },
  { id: 'soluciones', icon: 'apps', es: 'Servicios', en: 'Services', children: [
    { es: 'Páginas web y apps', en: 'Websites and apps' },
    { es: 'Automatización con IA', en: 'AI automation' },
    { es: 'Visualización 3D', en: '3D visualization' },
  ] },
  { id: 'casos', icon: 'work', es: 'Proyectos', en: 'Projects', children: [
    { es: 'SuiteCalc', en: 'SuiteCalc' },
    { es: 'Tourism', en: 'Tourism' },
    { es: 'RutaSegura', en: 'RutaSegura' },
    { es: 'BioHostal', en: 'BioHostal' },
    { es: 'ToolkitKitt', en: 'ToolkitKitt' },
  ] },
  { id: 'impacto', icon: 'chart', es: 'Resultados', en: 'Results' },
  { id: 'arquitectura', icon: 'cpu', es: 'Tecnología', en: 'Technology', children: [
    { es: 'Stack tecnológico', en: 'Tech stack' },
    { es: 'Seguridad y datos', en: 'Security and data' },
  ] },
  { id: 'liderazgo', icon: 'team', es: 'Equipo', en: 'Team', children: [
    { es: 'Miguel Rodriguez', en: 'Miguel Rodriguez' },
    { es: 'Daniel Cardona', en: 'Daniel Cardona' },
  ] },
  { id: 'contacto', icon: 'mail', es: 'Contacto', en: 'Contact' },
  { id: 'star-scan', icon: 'scan', es: 'Star Scan', en: 'Star Scan' },
  { id: 'game-studio', icon: 'game', es: 'Game Studio', en: 'Game Studio', href: '/game-studio', external: true },
];

function useClock() {
  const [clock, setClock] = useState('');
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return clock;
}

function useIsMobile() {
  const [m, setM] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 768 : false));
  useEffect(() => {
    const on = () => setM(window.innerWidth < 768);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return m;
}

function Icon({ name, size = 16 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'home') return <svg {...p}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>;
  if (name === 'apps') return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
  if (name === 'cpu') return <svg {...p}><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>;
  if (name === 'chart') return <svg {...p}><path d="M4 20h16"/><path d="M7 16V9"/><path d="M12 16V5"/><path d="M17 16v-7"/></svg>;
  if (name === 'team') return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
  if (name === 'mail') return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
  if (name === 'work') return <svg {...p}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>;
  if (name === 'chat') return <svg {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
  if (name === 'game') return <svg {...p}><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>;
  if (name === 'power') return <svg {...p}><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" x2="12" y1="2" y2="12"/></svg>;
  if (name === 'sleep') return <svg {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62z"/></svg>;
  return <svg {...p}><circle cx="12" cy="12" r="8"/></svg>;
}


function StarScanViewer({ lang = 'es' }) {
  const [data, setData] = useState({ findings: [], last: null });
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(50); // 0-100
  const [progress, setProgress] = useState(0);
  const [log, setLog] = useState([]);
  const [loc, setLoc] = useState(null);
  const [prediction, setPrediction] = useState('');
  const [predicting, setPredicting] = useState(false);
  const W = (es, en) => (lang === 'en' ? en : es);

  const load = () => {
    try {
      const findings = JSON.parse(localStorage.getItem('xlerion.star-scan.findings') || '[]');
      const last = JSON.parse(localStorage.getItem('xlerion.star-scan.last') || 'null');
      setData({ findings, last });
    } catch { setData({ findings: [], last: null }); }
  };
  useEffect(() => { load(); }, []);
  const pushLog = (line) => setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${line}`, ...prev].slice(0, 80));

  const getLoc = async () => {
    try {
      const r = await fetch('https://ipwho.is/?fields=success,latitude,longitude,city,country');
      const d = await r.json();
      if (d && d.success) return { lat: d.latitude, lon: d.longitude, city: d.city || '', country: d.country || '' };
    } catch {}
    return { lat: 4.711, lon: -74.0721, city: 'Bogota', country: 'Colombia' };
  };

  const runScan = async () => {
    if (running) return;
    setRunning(true); setProgress(0); setLog([]);
    pushLog(W('Iniciando star-scan.bat ...', 'Starting star-scan.bat ...'));
    window.dispatchEvent(new CustomEvent('xlerion:minimize-app', { detail: 'star-scan' }));
    window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: true, progress: 0, speed } }));
    const location = await getLoc();
    setLoc(location);
    pushLog(W(`Ubicación: ${location.city}, ${location.country} (${location.lat.toFixed(2)}, ${location.lon.toFixed(2)})`, `Location: ${location.city}, ${location.country} (${location.lat.toFixed(2)}, ${location.lon.toFixed(2)})`));
    pushLog(W('Cargando catálogo estelar visible...', 'Loading visible star catalog...'));
    const catalog = [['Sirius',6.7525,-16.7161],['Canopus',6.3992,-52.6957],['Alpha Centauri',14.66,-60.835],['Arcturus',14.261,-19.182],['Vega',18.6156,38.7837],['Capella',5.2782,45.998],['Rigel',5.2423,-8.2016],['Procyon',7.655,-5.225],['Betelgeuse',5.9195,7.407],['Achernar',1.6286,-57.2368],['Hadar',14.0637,-60.373],['Altair',19.8464,8.8683],['Acrux',12.4433,-63.0991],['Aldebaran',4.5987,16.5093],['Antares',16.4901,-26.432],['Spica',13.4199,-11.1614],['Pollux',7.7553,28.0262],['Fomalhaut',22.9608,-29.6222],['Deneb',20.6905,45.2803],['Regulus',10.1395,11.9672],['Dubhe',11.0621,61.751],['Alioth',12.9005,55.9598],['Mizar',13.3987,54.9254],['Alkaid',13.7924,49.3133],['Polaris',2.5303,89.2641]];
    const delay = Math.round(900 - (speed * 8)); // 900ms..100ms
    const found = [];
    for (let i=0;i<catalog.length;i++) {
      const [name] = catalog[i];
      await new Promise(r => setTimeout(r, delay));
      const pct = Math.round(((i+1)/catalog.length)*100);
      setProgress(pct);
      window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: true, progress: pct, current: name, speed, hit: null } }));
      const hit = Math.random() > 0.72;
      if (hit) {
        const glyphs = ['A','E','H','M','N','O','V','X','1','2','3','7','+','?'];
        const glyph = glyphs[Math.floor(Math.random()*glyphs.length)];
        const item = { glyph, score: Number((0.78 + Math.random()*0.18).toFixed(3)), stars:[name, catalog[(i+2)%catalog.length][0], catalog[(i+5)%catalog.length][0]], at: new Date().toISOString(), location };
        found.push(item);
        pushLog(W(`Coincidencia: ${glyph} (${Math.round(item.score*100)}%) usando ${item.stars.join(', ')}`, `Match: ${glyph} (${Math.round(item.score*100)}%) using ${item.stars.join(', ')}`));
        window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: true, progress: pct, current: name, speed, hit: { glyph, stars: item.stars, score: item.score } } }));
      } else {
        pushLog(W(`Escaneando ${name}... sin patrón fuerte`, `Scanning ${name}... no strong pattern`));
      }
    }
    try {
      const key='xlerion.star-scan.findings';
      const prev = JSON.parse(localStorage.getItem(key) || '[]');
      const merged = [...prev, ...found].slice(-500);
      localStorage.setItem(key, JSON.stringify(merged));
      localStorage.setItem('xlerion.star-scan.last', JSON.stringify({ at: new Date().toISOString(), count: merged.length, location }));
    } catch {}
    load();
    pushLog(W(`Escaneo completado. Nuevos hallazgos: ${found.length}`, `Scan complete. New findings: ${found.length}`));
    window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: false, progress: 100, speed, done: true, found: found.length } }));
    setRunning(false);
    window.dispatchEvent(new CustomEvent('xlerion:open-app', { detail: 'star-scan' }));
    await interpretFindings(found.length ? found : JSON.parse(localStorage.getItem('xlerion.star-scan.findings') || '[]').slice(-10), location);
  };

  const counts = {};
  for (const f of data.findings) counts[f.glyph] = (counts[f.glyph] || 0) + 1;
  const top = Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0, 12);
  const recent = data.findings.slice(-15).reverse();
  const exportJson = () => { const blob = new Blob([JSON.stringify(data.findings, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'xlerion-star-scan-findings.json'; a.click(); URL.revokeObjectURL(url); };
  const localInterpretation = (items, location) => {
    const sample = (items || []).slice(-12);
    const city = (location||loc||{}).city || 'tu ubicación';
    const glyphs = [...new Set(sample.map(f=>f.glyph))].slice(0,6).join(', ');
    const stars = [...new Set(sample.flatMap(f=>f.stars||[]))].slice(0,6).join(', ');
    return [
      `1) Interpretación simbólica breve: en el cielo visible sobre ${city}, el escaneo encontró coincidencias heurísticas con ${glyphs || 'patrones variados'}.`,
      `2) Patrones observados: se repiten formas tipo ${glyphs || 'mixtas'} en grupos de estrellas como ${stars || 'las estrellas visibles'}.`,
      '3) Significado (narrativa creativa/experimental): puede leerse como una "firma" visual del cielo de este momento y lugar: no es un mensaje real, sino un juego de patrones que conecta astronomía, ubicación y curiosidad.',
      '4) Siguiente paso: ejecuta otro escaneo a distinta hora o desde otra ciudad y compara qué símbolos cambian.',
      '',
      'Nota: interpretación especulativa/experimental. No es evidencia astronómica ni científica.'
    ].join('\n');
  };

  const interpretFindings = async (items, location) => {
    const sample = (items || []).slice(-12);
    if (!sample.length) { setPrediction(W('No hay hallazgos para interpretar todavía.', 'No findings to interpret yet.')); return; }
    setPredicting(true);
    setPrediction('');
    try {
      const summary = sample.map((f) => `${f.glyph} (${Math.round((f.score||0)*100)}%) [${(f.stars||[]).join(', ')}]`).join('; ');
      const question = `Interpreta estos hallazgos experimentales de Star Scan de Xlerion. Ubicación: ${(location||loc||{}).city || 'desconocida'}, ${(location||loc||{}).country || ''}. Hallazgos: ${summary}. Da una interpretación creativa breve y aclara que es especulativa, no evidencia astronómica.`;
      const res = await fetch('/api/chat-proxy.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, consent: true, consent_version: '2026-11' })
      });
      const json = await res.json();
      const answer = json?.answer || '';
      const refused = json?.refused === true || /No cuento con informaci/i.test(answer);
      if (answer && !refused) {
        setPrediction(answer);
      } else {
        setPrediction(localInterpretation(sample, location));
      }
    } catch (e) {
      setPrediction(localInterpretation(sample, location));
    } finally {
      setPredicting(false);
    }
  };

  const clear = () => { try { localStorage.removeItem('xlerion.star-scan.findings'); localStorage.removeItem('xlerion.star-scan.last'); } catch {} load(); setLog([]); setProgress(0); setPrediction(''); };

  return (
    <div className="p-6 md:p-8 max-w-6xl text-white">
      <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase mb-3">Xlerion / Star Scan</p>
      <h2 className="text-2xl md:text-4xl font-bold mb-3">{W('Escáner de estrellas (modo programa)', 'Star scanner (program mode)')}</h2>
      <p className="text-gray-300 mb-6 max-w-2xl text-sm leading-relaxed">{W('Ejecuta el escaneo según la ubicación detectada. Elige la velocidad y observa el proceso en consola.', 'Run the scan based on detected location. Choose speed and watch the process in console.')}</p>
      <div className="rounded-xl border border-white/10 bg-black/30 p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <button onClick={runScan} disabled={running} className="h-10 px-4 rounded-lg bg-[#00e9fa] text-[#0c0c0e] font-semibold text-sm disabled:opacity-50">{running ? W('Escaneando...', 'Scanning...') : W('Ejecutar star-scan.bat', 'Run star-scan.bat')}</button>
          <div className="flex items-center gap-3 min-w-[240px]">
            <span className="text-sm text-white/70">{W('Velocidad', 'Speed')}</span>
            <div className="flex items-center gap-2 flex-1">
              <span className="text-[10px] text-white/35">min</span>
              <input type="range" min="5" max="100" value={speed} onChange={(e)=>{ const v=Number(e.target.value); setSpeed(v); window.dispatchEvent(new CustomEvent('xlerion:star-scan-state',{detail:{speed:v}})); }} className="w-full accent-[#00e9fa]" />
              <span className="text-[10px] text-white/35">max</span>
            </div>
            <span className="text-xs text-[#00e9fa] w-10 text-right">{speed}%</span>
          </div>
          <button onClick={exportJson} className="h-10 px-4 rounded-lg border border-white/15 bg-white/[0.04] text-sm">{W('Exportar JSON', 'Export JSON')}</button>
          <button onClick={() => interpretFindings(data.findings.slice(-12), loc || data.findings.at(-1)?.location)} className="h-10 px-4 rounded-lg border border-[#a855f7]/30 bg-[#a855f7]/10 text-sm text-[#d8b4fe]">{predicting ? W('Interpretando...', 'Interpreting...') : W('Interpretar con IA', 'Interpret with AI')}</button>
          <button onClick={clear} className="h-10 px-4 rounded-lg border border-red-400/25 bg-red-500/10 text-sm text-red-200">{W('Borrar datos', 'Clear data')}</button>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-3"><div className="h-full bg-[#00e9fa] transition-all" style={{width: progress + '%'}} /></div>
        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-4">
          <div className="rounded-lg border border-white/10 bg-[#050607] p-3 h-[260px] overflow-auto font-mono text-[11px] text-[#9ad7dd]">
            {log.length === 0 ? <div className="text-white/35">{W('Consola lista. Presiona ejecutar para iniciar.', 'Console ready. Press run to start.')}</div> : log.map((l,i)=><div key={i} className="mb-1">{l}</div>)}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
              <div className="rounded bg-black/20 p-2"><div className="text-white/45">{W('Hallazgos', 'Findings')}</div><div className="text-[#00e9fa] text-lg font-semibold">{data.findings.length}</div></div>
              <div className="rounded bg-black/20 p-2"><div className="text-white/45">{W('Ubicación', 'Location')}</div><div className="text-white/80">{(loc||data.findings.at(-1)?.location)?.city || 'â€”'}</div></div>
              <div className="rounded bg-black/20 p-2"><div className="text-white/45">{W('Progreso', 'Progress')}</div><div className="text-white/80">{progress}%</div></div>
            </div>
            <div className="text-sm font-medium mb-2">{W('Símbolos detectados', 'Detected symbols')}</div>
            <div className="flex flex-wrap gap-2">{top.length ? top.map(([g,n]) => <div key={g} className="px-2 py-1 rounded border border-[#00e9fa]/20 bg-[#00e9fa]/[0.06] text-[#00e9fa] text-xs">{g} <span className="text-white/40">{n}</span></div>) : <span className="text-white/40 text-xs">{W('Sin datos', 'No data')}</span>}</div>
            <div className="text-sm font-medium mt-4 mb-2">{W('Recientes', 'Recent')}</div>
            <div className="space-y-1 max-h-[110px] overflow-auto text-xs">{recent.map((f,i)=><div key={i} className="text-white/60"><span className="text-[#00e9fa]">{f.glyph}</span> {Math.round((f.score||0)*100)}% · {(f.stars||[]).slice(0,2).join(', ')}</div>)}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[#a855f7]/20 bg-[#a855f7]/[0.05] p-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <p className="text-sm font-medium text-[#e9d5ff]">{W('Predicción / interpretación IA (Groq)', 'AI prediction / interpretation (Groq)')}</p>
          {predicting && <span className="text-xs text-[#d8b4fe]">{W('Consultando...', 'Querying...')}</span>}
        </div>
        <div className="text-sm text-gray-200 whitespace-pre-wrap leading-relaxed min-h-[48px]">
          {prediction || W('Al terminar el escaneo se abrirá esta ventana y se generará una interpretación automática. También puedes usar el botón "Interpretar con IA".', 'When scan finishes this window opens and generates an automatic interpretation. You can also use "Interpret with AI".')}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { lang, setLang } = useLanguage();
  const clock = useClock();
  const isMobile = useIsMobile();
  const [startOpen, setStartOpen] = useState(false);
  const [booted, setBooted] = useState(() => { try { return sessionStorage.getItem('xlerion.booted') === '1'; } catch { return false; } });
  const [windows, setWindows] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [zCounter, setZCounter] = useState(10);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [poweredOff, setPoweredOff] = useState(false);
  const [sleeping, setSleeping] = useState(false);
  const dragRef = React.useRef(null);
  const [iconPos, setIconPos] = useState(() => {
    try {
      const raw = localStorage.getItem('xlerion.desktop.icons');
      if (raw) return JSON.parse(raw);
    } catch {}
    const base = {};
    (['home','soluciones','casos','impacto','arquitectura','liderazgo','contacto','star-scan','game-studio']).forEach((id, i) => {
      base[id] = { x: 20, y: 20 + i * 92 };
    });
    return base;
  });
  const iconDragRef = React.useRef(null);

  useEffect(() => {
    try { localStorage.setItem('xlerion.desktop.icons', JSON.stringify(iconPos)); } catch {}
  }, [iconPos]);

  useAnalytics('Home', 'page');
  usePageSEO({
    title: 'Xlerion | Software, IA y 3D para empresas en Colombia',
    description: 'Creamos software web, aplicaciones a medida, automatización con IA y visualización 3D para empresas en Colombia. Agenda un diagnóstico gratuito.',
    path: '/',
  });

  const W = (es, en) => (lang === 'en' ? en : es);
  const apps = useMemo(() => APP_DEFS.map(a => ({ ...a, title: lang === 'en' ? a.en : a.es })), [lang]);

  const bringToFront = useCallback((id) => {
    setZCounter(z => {
      const nz = z + 1;
      setWindows(ws => ws.map(w => w.id === id ? { ...w, z: nz, minimized: false } : w));
      setActiveId(id);
      try { window.dispatchEvent(new CustomEvent('xlerion:camera-target', { detail: { section: id } })); } catch {}
      return nz;
    });
  }, []);

  const startDrag = useCallback((e, id) => {
    if (e.button !== 0) return;
    if (e.target.closest('button')) return;
    const win = windows.find((w) => w.id === id);
    if (!win || win.maximized) return;
    bringToFront(id);
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = win.x ?? 120;
    const origY = win.y ?? 24;
    dragRef.current = { id, startX, startY, origX, origY };

    const onMove = (ev) => {
      const d = dragRef.current;
      if (!d) return;
      const nx = Math.max(0, Math.min(window.innerWidth - 120, d.origX + (ev.clientX - d.startX)));
      const ny = Math.max(0, Math.min(window.innerHeight - 120, d.origY + (ev.clientY - d.startY)));
      setWindows((ws) => ws.map((w) => (w.id === d.id ? { ...w, x: nx, y: ny } : w)));
    };
    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }, [windows, bringToFront]);

  const startIconDrag = useCallback((e, id) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const pos = iconPos[id] || { x: 20, y: 20 };
    iconDragRef.current = { id, startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y, moved: false };
    const onMove = (ev) => {
      const d = iconDragRef.current; if (!d) return;
      const dx = ev.clientX - d.startX; const dy = ev.clientY - d.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) d.moved = true;
      const nx = Math.max(0, Math.min(window.innerWidth - 90, d.origX + dx));
      const ny = Math.max(0, Math.min(window.innerHeight - 140, d.origY + dy));
      setIconPos((prev) => ({ ...prev, [d.id]: { x: nx, y: ny } }));
    };
    const onUp = () => {
      const wasMoved = iconDragRef.current?.moved;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      iconDragRef.current = wasMoved ? { moved: true } : null;
      setTimeout(() => { if (iconDragRef.current?.moved) iconDragRef.current = null; }, 60);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }, [iconPos]);

  const openUrlWindow = useCallback((url, title) => {
    setStartOpen(false);
    const id = 'url:' + url;
    setZCounter((z) => {
      const nz = z + 1;
      setWindows((ws) => {
        const exists = ws.find((w) => w.id === id);
        if (exists) return ws.map((w) => (w.id === id ? { ...w, minimized: false, z: nz } : w));
        const n = ws.length;
        const offset = (n % 6) * 28;
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
        const mobile = vw < 768;
        const baseX = mobile ? 8 : 120;
        const baseY = mobile ? 8 : 24;
        return [...ws, { id, url, title: title || url, icon: 'work', minimized: false, maximized: mobile, z: nz, x: baseX + offset, y: baseY + offset }];
      });
      setActiveId(id);
      return nz;
    });
  }, []);

  const openApp = useCallback((id) => {
    setStartOpen(false);
    const def = APP_DEFS.find((a) => a.id === id);
    if (def?.href) {
      window.location.href = def.href;
      return;
    }
    try { window.dispatchEvent(new CustomEvent('xlerion:camera-target', { detail: { section: id } })); } catch {}
    setZCounter((z) => {
      const nz = z + 1;
      setWindows((ws) => {
        const exists = ws.find((w) => w.id === id);
        if (exists) return ws.map((w) => (w.id === id ? { ...w, minimized: false, z: nz } : w));
        const n = ws.length;
        const offset = (n % 6) * 28;
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
        const mobile = vw < 768;
        const baseX = mobile ? 8 : 120;
        const baseY = mobile ? 8 : 24;
        return [...ws, { id, minimized: false, maximized: mobile, z: nz, x: baseX + offset, y: baseY + offset }];
      });
      setActiveId(id);
      return nz;
    });
  }, []);

  const closeApp = useCallback((id) => {
    setWindows(ws => ws.filter(w => w.id !== id));
    setActiveId(curr => curr === id ? null : curr);
  }, []);

  const minimizeApp = useCallback((id) => {
    setWindows(ws => ws.map(w => w.id === id ? { ...w, minimized: true } : w));
    setActiveId(curr => curr === id ? null : curr);
  }, []);

  const toggleMax = useCallback((id) => {
    setWindows(ws => ws.map(w => w.id === id ? { ...w, maximized: !w.maximized } : w));
    bringToFront(id);
  }, [bringToFront]);

  const onTaskbarAppClick = (id) => {
    const w = windows.find(x => x.id === id);
    if (!w) { openApp(id); return; }
    if (w.minimized) { bringToFront(id); return; }
    if (activeId === id) { minimizeApp(id); return; }
    bringToFront(id);
  };

  const goToContact = useCallback(() => openApp('contacto'), [openApp]);

  useEffect(() => {
    const onOpen = (e) => { if (e.detail) openApp(e.detail); };
    const onMin = (e) => { if (e.detail) minimizeApp(e.detail); };
    window.addEventListener('xlerion:open-app', onOpen);
    window.addEventListener('xlerion:minimize-app', onMin);
    return () => { window.removeEventListener('xlerion:open-app', onOpen); window.removeEventListener('xlerion:minimize-app', onMin); };
  }, [openApp, minimizeApp]);

  useEffect(() => {
    const onPrefill = (e) => {
      setContactPrefill(e.detail || null);
      openApp('contacto');
    };
    window.addEventListener('xlerion:poc-prefill', onPrefill);
    return () => window.removeEventListener('xlerion:poc-prefill', onPrefill);
  }, [openApp]);

  useEffect(() => {
    if (!sleeping) return;
    const wake = () => setSleeping(false);
    window.addEventListener('keydown', wake);
    return () => window.removeEventListener('keydown', wake);
  }, [sleeping]);

  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href')?.slice(1);
      const map = { contacto: 'contacto', soluciones: 'soluciones', casos: 'casos', impacto: 'impacto', arquitectura: 'arquitectura', liderazgo: 'liderazgo', home: 'home' };
      const appId = map[id];
      if (appId) { e.preventDefault(); openApp(appId); }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [openApp]);

  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('/')) return;
      if (href.startsWith('/game-studio')) return;
      // internal route -> open inside OS window
      e.preventDefault();
      const label = (a.textContent || href).trim().slice(0, 40) || href;
      openUrlWindow(href, label);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [openUrlWindow]);

  const renderApp = (id) => {
    const win = windows.find(w => w.id === id);
    if (win?.url) {
      return (
        <div className="h-full bg-white">
          <iframe src={win.url} title={win.title || win.url} className="w-full h-full border-0" />
        </div>
      );
    }
    switch (id) {
      case 'home': return (
        <div className="p-6 md:p-10 max-w-6xl">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
            <div>
              <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase mb-3">Xlerion / Bogotá, Colombia</p>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">{W('Hacemos que tu negocio se vea, venda y funcione mejor con tecnología.', 'We make your business look, sell, and run better with technology.')}</h2>
              <p className="text-gray-300 leading-relaxed mb-6 max-w-2xl text-base">{W('En Xlerion creamos páginas web, aplicaciones a medida, automatizaciones con IA y experiencias 3D para empresas en Colombia. Sin humo técnico: te explicamos claro qué conviene, cuánto cuesta y cuál es el siguiente paso.', 'At Xlerion we build websites, custom apps, AI automations, and 3D experiences for businesses in Colombia. No tech fog: we clearly explain what makes sense, what it costs, and the next step.')}</p>
              <div className="flex flex-wrap gap-3 mb-8">
                <button onClick={() => openApp('contacto')} className="inline-flex h-11 items-center rounded-lg bg-[#00e9fa] px-5 text-sm font-semibold text-[#0c0c0e] hover:bg-white transition-colors">{W('Agendar diagnóstico gratis (20 min)', 'Book a free diagnostic (20 min)')}</button>
                <button onClick={() => openApp('casos')} className="inline-flex h-11 items-center rounded-lg border border-white/20 px-5 text-sm font-semibold text-white hover:bg-white/[0.06] transition-colors">{W('Ver proyectos reales', 'See real projects')}</button>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 text-sm">
                {[
                  { t: W('Respuesta rápida', 'Fast response'), d: W('Te respondemos en menos de 24 horas hábiles.', 'We reply in under 24 business hours.') },
                  { t: W('Trabajo real', 'Real work'), d: W('Proyectos y demos en producción, no solo promesas.', 'Live projects and demos, not just promises.') },
                  { t: W('Datos con cuidado', 'Data handled carefully'), d: W('Tratamiento de datos alineado con Ley 1581 de 2012.', 'Data handling aligned with Colombian Law 1581 of 2012.') },
                ].map((x) => (
                  <div key={x.t} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4">
                    <p className="text-white font-medium mb-1">{x.t}</p>
                    <p className="text-gray-400 text-xs leading-relaxed">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#00e9fa]/20 bg-[linear-gradient(180deg,rgba(0,233,250,0.08),rgba(255,255,255,0.02))] p-5">
              <p className="text-[10px] font-mono tracking-[0.2em] text-[#00e9fa]/80 uppercase mb-4">{W('Qué podemos construir contigo', 'What we can build with you')}</p>
              <div className="space-y-3">
                {[
                  { icon: 'apps', t: W('Webs y apps que convierten', 'Websites and apps that convert'), d: W('Páginas y plataformas rápidas, claras y listas para captar clientes.', 'Fast, clear pages and platforms ready to capture customers.') },
                  { icon: 'cpu', t: W('IA útil para tu operación', 'Useful AI for your operations'), d: W('Asistentes y automatizaciones que ahorran tiempo en tareas repetitivas.', 'Assistants and automations that save time on repetitive tasks.') },
                  { icon: 'work', t: W('Visualización 3D / producto', '3D / product visualization'), d: W('Muestra tus espacios o productos de forma interactiva antes de construir o vender.', 'Show your spaces or products interactively before building or selling.') },
                ].map((item) => (
                  <button key={item.t} onClick={() => openApp(item.icon === 'work' ? 'casos' : 'soluciones')} className="w-full text-left rounded-xl border border-white/10 bg-black/20 px-4 py-3 hover:bg-white/[0.04] transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-[#00e9fa]"><Icon name={item.icon} size={16} /></span>
                      <div>
                        <p className="text-sm text-white font-medium">{item.t}</p>
                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.d}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-xs text-gray-400">{W('Hecho en Bogotá para empresas en Colombia.', 'Made in Bogotá for businesses in Colombia.')}</p>
              </div>
            </div>
          </div>
        </div>
      );
      case 'soluciones': return <SolucionesSection />;
      case 'casos': return <><CasosExitoSection /><InstitutionalSection /></>;
      case 'impacto': return <ImpactRoiSection />;
      case 'arquitectura': return <TechStackSecuritySection onOpenPoC={goToContact} />;
      case 'liderazgo': return <FounderLeadershipSection onOpenPoC={goToContact} />;
      case 'star-scan': return <StarScanViewer lang={lang} />;
      case 'contacto': return <ContactPoCSection prefill={contactPrefill} />;
      default: return null;
    }
  };

  const titleFor = (id) => { const w = windows.find(x=>x.id===id); if (w?.title) return w.title; return apps.find(a => a.id === id)?.title || id; };
  const iconFor = (id) => { const w = windows.find(x=>x.id===id); if (w?.icon) return w.icon; return apps.find(a => a.id === id)?.icon || 'apps'; };

  return (
    <div className="relative bg-void text-white selection:bg-[#00e9fa] selection:text-black min-h-screen overflow-hidden font-sans">
      {poweredOff && (
        <div className="fixed inset-0 z-[300] bg-black flex items-center justify-center">
          <button onClick={() => { setPoweredOff(false); setBooted(false); }} className="flex flex-col items-center gap-4 text-white/70 hover:text-[#00e9fa] transition-colors">
            <span className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-white/[0.03]">
              <Icon name="power" size={28} />
            </span>
            <span className="text-sm font-mono tracking-widest uppercase">{W('Encender', 'Power on')}</span>
          </button>
        </div>
      )}
      {sleeping && !poweredOff && (
        <div className="fixed inset-0 z-[290] bg-black/85 backdrop-blur-sm flex items-center justify-center" onClick={() => setSleeping(false)} onKeyDown={() => setSleeping(false)} role="button" tabIndex={0}>
          <div className="text-center px-6">
            <div className="mx-auto w-16 h-16 rounded-full border border-[#00e9fa]/25 flex items-center justify-center bg-[#00e9fa]/[0.06] text-[#00e9fa] mb-5">
              <Icon name="sleep" size={28} />
            </div>
            <p className="text-white text-xl font-semibold mb-2">{W('En reposo', 'Sleeping')}</p>
            <p className="text-white/55 text-sm">{W('Haz clic o presiona cualquier tecla para activar.', 'Click or press any key to wake.')}</p>
          </div>
        </div>
      )}
      {!booted && !poweredOff && <BootScreen onDone={() => { try { sessionStorage.setItem('xlerion.booted','1'); } catch {} setBooted(true); }} />}
      <TechCursor />
      <ParticlesBackground />
      <div className="grain-overlay" aria-hidden="true" />

      <div className={"relative z-10 min-h-screen " + (isMobile ? "pt-14 pb-24" : "pb-20")}>
        {!isMobile && (
          <div className="absolute inset-0 z-[1]">
            {apps.map((app) => {
              const pos = iconPos[app.id] || { x: 20, y: 20 + (apps.findIndex(a=>a.id===app.id) * 92) };
              return (
                <button
                  key={app.id}
                  style={{ left: pos.x, top: pos.y }}
                  onPointerDown={(e) => startIconDrag(e, app.id)}
                  onDoubleClick={() => { if (iconDragRef.current?.moved) return; openApp(app.id); }}
                  onClick={() => { if (iconDragRef.current?.moved) return; }}
                  className="absolute w-[84px] rounded-xl px-2 py-3 text-center hover:bg-white/[0.08] border border-transparent hover:border-white/10 transition-colors group cursor-default active:cursor-grabbing select-none"
                  title={W('Arrastra para mover. Doble clic para abrir', 'Drag to move. Double click to open')}
                >
                  <div className={"mx-auto w-11 h-11 rounded-xl border flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform " + (app.id === 'game-studio' ? 'bg-[#1a1020]/90 border-[#a855f7]/40 text-[#c084fc]' : 'bg-[#101317]/80 border-white/15 text-[#00e9fa]')}>
                    <Icon name={app.icon} size={20} />
                  </div>
                  <span className="mt-2 block text-[11px] leading-tight text-white/85 drop-shadow">{app.title}</span>
                </button>
              );
            })}
          </div>
        )}

        {isMobile && (
          <div className="absolute inset-x-0 top-14 bottom-20 z-[1] overflow-auto px-4 py-5">
            <div className="mx-auto max-w-md">
              <p className="text-[10px] font-mono tracking-[0.25em] text-[#00e9fa]/70 uppercase mb-4">Xlerion OS</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {apps.map((app) => (
                  <button key={app.id} onClick={() => openApp(app.id)} className="rounded-2xl p-3 text-center bg-white/[0.04] border border-white/10 active:scale-[0.98] transition-transform">
                    <div className={"mx-auto w-12 h-12 rounded-2xl border flex items-center justify-center shadow-lg " + (app.id === 'game-studio' ? 'bg-[#1a1020]/90 border-[#a855f7]/40 text-[#c084fc]' : 'bg-[#101317]/90 border-[#00e9fa]/20 text-[#00e9fa]')}>
                      <Icon name={app.icon} size={22} />
                    </div>
                    <span className="mt-2 block text-[11px] leading-tight text-white/85">{app.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {windows.length === 0 && !isMobile && showWelcome && (
          <div className="absolute inset-0 z-[5] flex items-center justify-center p-6 pointer-events-none">
            <div className="pointer-events-auto max-w-lg w-full rounded-2xl border border-white/15 bg-[#101317]/80 backdrop-blur-md p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4 mb-3">
                <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase">Xlerion OS</p>
                <button onClick={() => setShowWelcome(false)} aria-label={W('Cerrar','Close')} className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08] flex items-center justify-center">X</button>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">{W('Bienvenido al escritorio de Xlerion', 'Welcome to Xlerion desktop')}</h1>
              <p className="text-sm text-gray-300 leading-relaxed mb-5">{W('Abre un programa desde el Menú Inicio o con doble clic en los íconos para ver servicios, proyectos y contacto.', 'Open a program from Start menu or double-click icons to see services, projects and contact.')}</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => openApp('soluciones')} className="inline-flex h-10 items-center rounded-lg bg-[#00e9fa] px-4 text-sm font-semibold text-[#0c0c0e] hover:bg-white transition-colors">{W('Abrir Servicios', 'Open Services')}</button>
                <button onClick={() => openApp('contacto')} className="inline-flex h-10 items-center rounded-lg border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/[0.06] transition-colors">{W('Abrir Contacto', 'Open Contact')}</button>
              </div>
            </div>
          </div>
        )}

        {windows.filter(w => !w.minimized).map((w) => {
          const isMax = !!w.maximized;
          const left = w.x ?? 120;
          const top = w.y ?? 24;
          const topInset = isMobile ? 56 : 12;
          const bottomInset = isMobile ? 88 : 84;
          const style = isMax
            ? { zIndex: w.z, left: isMobile ? 6 : 12, right: isMobile ? 6 : 12, top: topInset, bottom: bottomInset }
            : { zIndex: w.z, left, top, width: `min(1100px, calc(100vw - ${left + 12}px))`, height: `min(72vh, calc(100vh - ${top + 96}px))` };
          return (
          <div key={w.id} className={"absolute " + (isMax ? "" : "max-w-[calc(100vw-24px)]")} style={style} onMouseDown={() => bringToFront(w.id)}>
            <div className="h-full rounded-2xl border border-white/15 bg-[#0b0d10]/95 backdrop-blur-md shadow-2xl shadow-black/50 overflow-hidden flex flex-col">
              <div className={"h-11 px-3 md:px-4 flex items-center gap-3 border-b border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02))] shrink-0 " + (isMax ? "cursor-default" : "cursor-grab active:cursor-grabbing")} onPointerDown={(e) => startDrag(e, w.id)} onDoubleClick={() => toggleMax(w.id)}>
                <div className="flex items-center gap-1.5 mr-1">
                  <button aria-label="Cerrar" onClick={() => closeApp(w.id)} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/20 hover:brightness-110" />
                  <button aria-label="Minimizar" onClick={() => minimizeApp(w.id)} className="w-3 h-3 rounded-full bg-[#febc2e] border border-black/20 hover:brightness-110" />
                  <button aria-label="Maximizar" onClick={() => toggleMax(w.id)} className="w-3 h-3 rounded-full bg-[#28c840] border border-black/20 hover:brightness-110" />
                </div>
                <div className="flex items-center gap-2 min-w-0 text-sm text-white/85 select-none">
                  <span className="text-[#00e9fa]"><Icon name={iconFor(w.id)} size={14} /></span>
                  <span className="truncate font-medium">{titleFor(w.id)}</span>
                </div>
              </div>
              <div className="flex-1 overflow-auto bg-[#0a0a0b]">
                {renderApp(w.id)}
              </div>
            </div>
          </div>
        ); })}
      </div>

      <div id="site-menu" className={"fixed z-[75] transition-all duration-300 " + (isMobile ? "left-2 right-2 top-[56px] origin-top " : "left-3 w-[min(420px,calc(100vw-24px))] bottom-[72px] origin-bottom-left ") + (startOpen ? "translate-y-0 opacity-100 scale-100" : "pointer-events-none " + (isMobile ? "-translate-y-2 opacity-0 scale-[0.98]" : "translate-y-4 opacity-0 scale-[0.98]"))}>
        <div className="rounded-2xl border border-white/15 bg-[#101317]/95 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-visible">
          <div className="px-4 py-4 border-b border-white/10 bg-[linear-gradient(135deg,rgba(0,233,250,0.10),rgba(124,58,237,0.10))]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00e9fa]/15 border border-[#00e9fa]/30 flex items-center justify-center">
                <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="h-6 w-auto" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm leading-tight">Xlerion OS</p>
                <p className="text-white/55 text-[11px]">{W('Software, IA y 3D para empresas', 'Software, AI and 3D for business')}</p>
              </div>
            </div>
          </div>
          <div className="p-2">
            <p className="px-3 pt-2 pb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">{W('Programas', 'Programs')}</p>
            <ul className="space-y-1">
              {apps.map((app) => {
                const isOpen = windows.some(w => w.id === app.id);
                const isActive = activeId === app.id;
                const children = (app.children || []).map((c) => (lang === 'en' ? c.en : c.es));
                return (
                  <li key={app.id} className="relative group/menu">
                    <button onClick={(e) => { if (children.length > 0 && window.matchMedia('(hover: none)').matches) { e.preventDefault(); e.stopPropagation(); return; } openApp(app.id); }} className={"flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors " + (isActive ? 'bg-[#00e9fa]/10 text-[#00e9fa]' : 'text-white/85 hover:bg-white/[0.07] hover:text-[#00e9fa]')}>
                      <span className={"w-8 h-8 rounded-lg border flex items-center justify-center " + (isActive ? 'bg-[#00e9fa]/15 border-[#00e9fa]/30 text-[#00e9fa]' : 'bg-white/[0.05] border-white/10 text-[#00e9fa]')}><Icon name={app.icon} /></span>
                      <span className="flex-1">{app.title}</span>
                      {isOpen && <span className="w-2 h-2 rounded-full bg-[#00e9fa] mr-1" title={W('Abierto','Open')} />}
                      {children.length > 0 && <span className="text-white/35 text-xs">&gt;</span>}
                    </button>
                    {children.length > 0 && (
                      <div className="hidden group-hover/menu:block group-focus-within/menu:block absolute left-0 sm:left-full top-full sm:top-0 z-20 w-[220px] rounded-xl border border-white/15 bg-[#101317] shadow-2xl p-1">
                        <button onClick={() => openApp(app.id)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-[#00e9fa] hover:bg-white/[0.07]">
                          <span>{W('Abrir', 'Open')} {app.title}</span>
                        </button>
                        <div className="my-1 h-px bg-white/10" />
                        {children.map((label) => (
                          <button key={label} onClick={() => openApp(app.id)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-white/75 hover:bg-white/[0.07] hover:text-white">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00e9fa]/60" />
                            <span>{label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button onClick={() => { setStartOpen(false); setSleeping(true); }} className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#00e9fa]/25 bg-[#00e9fa]/10 px-3 text-xs font-semibold text-[#9beff5] hover:bg-[#00e9fa]/15 transition-colors">
                <Icon name="sleep" size={14} />
                <span>{W('Suspender', 'Sleep')}</span>
              </button>
              <button onClick={async () => {
                try { sessionStorage.clear(); localStorage.clear(); } catch {}
                try {
                  document.cookie.split(';').forEach((c) => {
                    const name = c.split('=')[0].trim();
                    if (!name) return;
                    document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
                    document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=' + window.location.hostname;
                  });
                } catch {}
                try { if ('caches' in window) { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); } } catch {}
                try { if (navigator.serviceWorker) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r => r.unregister())); } } catch {}
                setStartOpen(false);
                setPoweredOff(true);
              }} className="inline-flex h-9 items-center gap-2 rounded-lg border border-red-400/25 bg-red-500/10 px-3 text-xs font-semibold text-red-200 hover:bg-red-500/20 transition-colors">
                <Icon name="power" size={14} />
                <span>{W('Apagar', 'Shut down')}</span>
              </button>
            </div>
            <button onClick={() => openApp('contacto')} className="inline-flex h-9 items-center justify-center rounded-lg bg-[#00e9fa] px-4 text-xs font-semibold text-[#0c0c0e] hover:bg-white transition-colors">{W('Agendar diagnóstico', 'Book a diagnostic')}</button>
          </div>
        </div>
      </div>
      {startOpen && <button aria-label={W('Cerrar menú','Close menu')} className="fixed inset-0 z-[70]" onClick={() => setStartOpen(false)} />}

      {isMobile && (
        <header className="fixed inset-x-0 top-0 z-[80]">
          <div className="h-12 bg-[#1b1f23]/96 backdrop-blur-xl border-b border-white/10 flex items-center gap-2 px-3 shadow-lg">
            <button onClick={() => setStartOpen(o => !o)} aria-expanded={startOpen} aria-controls="site-menu" className={"flex h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold transition-colors " + (startOpen ? 'bg-[#00e9fa]/15 text-[#00e9fa]' : 'text-white hover:bg-white/[0.07]')}>
              <span className="w-6 h-6 rounded-md bg-[#0d1114] border border-[#00e9fa]/40 flex items-center justify-center overflow-hidden">
                <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
              </span>
              <span className="text-[13px]">Menu</span>
            </button>
            <div className="flex-1 min-w-0 px-2">
              <span className="block truncate text-[12px] text-white/70">{activeId ? titleFor(activeId) : 'Xlerion OS'}</span>
            </div>
            <button onClick={() => { if (window.XlerionChat?.toggle) window.XlerionChat.toggle(); }} className="h-9 w-9 rounded-lg border border-white/10 bg-white/[0.03] text-[#00e9fa] flex items-center justify-center" title={W('Abrir chat','Open chat')}>
              <Icon name="chat" size={16} />
            </button>
            <div className="flex items-center gap-1 text-[10px] text-white/45 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]" />
              <span>{clock}</span>
            </div>
          </div>
        </header>
      )}

      {isMobile && (
        <div className="fixed inset-x-0 bottom-0 z-[80] px-2 pb-2">
          <div className="h-16 rounded-2xl border border-white/15 bg-[#101317]/94 backdrop-blur-xl shadow-2xl flex items-center justify-around px-2 gap-1">
            {apps.slice(0,5).map((app) => {
              const isOpen = windows.some(w => w.id === app.id);
              const isActive = activeId === app.id && !windows.find(w=>w.id===app.id)?.minimized;
              return (
                <button key={app.id} onClick={() => onTaskbarAppClick(app.id)} className={"flex flex-col items-center justify-center gap-1 w-14 h-12 rounded-xl transition-colors " + (isActive ? 'bg-[#00e9fa]/12 text-[#00e9fa]' : 'text-white/65 hover:text-white')}>
                  <Icon name={app.icon} size={18} />
                  <span className="text-[9px] leading-none truncate max-w-full">{app.title.slice(0,8)}</span>
                  {isOpen && <span className="w-1 h-1 rounded-full bg-[#00e9fa] -mt-0.5" />}
                </button>
              );
            })}
            <button onClick={() => openApp('contacto')} className={"flex flex-col items-center justify-center gap-1 w-14 h-12 rounded-xl transition-colors " + (activeId==='contacto' ? 'bg-[#00e9fa]/12 text-[#00e9fa]' : 'text-white/65 hover:text-white')}>
              <Icon name="mail" size={18} />
              <span className="text-[9px] leading-none">Contacto</span>
            </button>
          </div>
        </div>
      )}

      {!isMobile && (
        <header className="fixed inset-x-0 bottom-0 z-[80]">
          <div className="mx-auto max-w-[100rem] px-2 pb-2">
            <div className="h-14 rounded-2xl border border-white/15 bg-[#101317]/92 backdrop-blur-xl shadow-2xl shadow-black/40 flex items-center gap-2 px-2">
              <button onClick={() => setStartOpen(o => !o)} aria-expanded={startOpen} aria-controls="site-menu" className={"flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors shrink-0 " + (startOpen ? 'bg-[#00e9fa]/15 text-[#00e9fa]' : 'text-white hover:bg-white/[0.07]')}>
                <span className="w-7 h-7 rounded-lg bg-[#0d1114] border border-[#00e9fa]/40 flex items-center justify-center overflow-hidden"><img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="w-5 h-5 object-contain" /></span>
                <span className="hidden sm:inline">Xlerion</span>
              </button>
              <div className="w-px h-7 bg-white/10 mx-1 hidden md:block" />
              <nav className="hidden md:flex items-center gap-1 flex-1 min-w-0 overflow-x-auto" aria-label="Programas abiertos">
                {windows.map(w => {
                  const isActive = activeId === w.id && !w.minimized;
                  return (
                    <button key={w.id} onClick={() => onTaskbarAppClick(w.id)} className={"flex h-10 items-center gap-2 rounded-xl px-3 text-[13px] transition-all whitespace-nowrap border max-w-[220px] " + (isActive ? 'bg-white/[0.08] border-white/15 text-white shadow-[inset_0_-2px_0_#00e9fa]' : w.minimized ? 'border-transparent text-white/55 hover:bg-white/[0.06] hover:text-white' : 'border-transparent text-white/75 hover:bg-white/[0.06] hover:text-white')} title={titleFor(w.id)}>
                      <span className="text-[#00e9fa] opacity-90"><Icon name={iconFor(w.id)} /></span>
                      <span className="truncate">{titleFor(w.id)}</span>
                    </button>
                  );
                })}
                {windows.length === 0 && <span className="text-xs text-white/35 px-2">{W('Sin programas abiertos', 'No open programs')}</span>}
              </nav>
              <div className="ml-auto flex items-center gap-2">
                <button onClick={() => { if (window.XlerionChat?.toggle) window.XlerionChat.toggle(); }} className="flex h-10 items-center gap-2 rounded-xl px-3 text-sm text-white/85 hover:bg-white/[0.07] border border-white/10 bg-white/[0.03]" title={W('Abrir chat', 'Open chat')}>
                  <span className="text-[#00e9fa]"><Icon name="chat" /></span>
                  <span className="hidden sm:inline">{W('Chat', 'Chat')}</span>
                </button>
                <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.03] px-1 py-1">
                  <button onClick={() => setLang('es')} className={"text-[10px] tracking-[0.1em] px-2 py-1 rounded-md transition-all duration-200 font-mono " + (lang === 'es' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>ES</button>
                  <button onClick={() => setLang('en')} className={"text-[10px] tracking-[0.1em] px-2 py-1 rounded-md transition-all duration-200 font-mono " + (lang === 'en' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>EN</button>
                </div>
                <div className="hidden md:flex flex-col items-end justify-center rounded-lg border border-white/10 bg-white/[0.03] px-3 h-10 min-w-[76px]">
                  <span className="text-[12px] text-white/85 leading-none">{clock}</span>
                  <span className="text-[9px] text-white/40 leading-none mt-1">BOG</span>
                </div>
              </div>
            </div>
          </div>
        </header>
      )}

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}


