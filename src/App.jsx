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

const STAR_CATALOG = [['Sirius',6.7525,-16.7161],['Canopus',6.3992,-52.6957],['Alpha Centauri',14.66,-60.835],['Arcturus',14.261,-19.182],['Vega',18.6156,38.7837],['Capella',5.2782,45.998],['Rigel',5.2423,-8.2016],['Procyon',7.655,-5.225],['Betelgeuse',5.9195,7.407],['Achernar',1.6286,-57.2368],['Hadar',14.0637,-60.373],['Altair',19.8464,8.8683],['Acrux',12.4433,-63.0991],['Aldebaran',4.5987,16.5093],['Antares',16.4901,-26.432],['Spica',13.4199,-11.1614],['Pollux',7.7553,28.0262],['Fomalhaut',22.9608,-29.6222],['Deneb',20.6905,45.2803],['Regulus',10.1395,11.9672],['Dubhe',11.0621,61.751],['Alioth',12.9005,55.9598],['Mizar',13.3987,54.9254],['Alkaid',13.7924,49.3133],['Polaris',2.5303,89.2641]];

async function getStarLocation() {
  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    try {
      const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 7000, maximumAge: 300000 });
      });
      if (pos?.coords) {
        let city = '', country = '';
        try { const r = await fetch('https://ipwho.is/?fields=success,city,country,region'); const d = await r.json(); if (d?.success) { city = d.city || d.region || ''; country = d.country || ''; } } catch {}
        return { lat: pos.coords.latitude, lon: pos.coords.longitude, city: city || 'Tu ubicación', country, source: 'gps' };
      }
    } catch {}
  }
  try {
    const r = await fetch('https://ipwho.is/?fields=success,latitude,longitude,city,country,region');
    const d = await r.json();
    if (d && d.success) return { lat: d.latitude, lon: d.longitude, city: d.city || d.region || '', country: d.country || '', source: 'ip' };
  } catch {}
  return { lat: 4.711, lon: -74.0721, city: 'Bogota', country: 'Colombia', source: 'fallback' };
}

function gmstDeg(date) {
  const d = date instanceof Date ? date : new Date(date || Date.now());
  const jd = d.getTime()/86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525;
  let g = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933*T*T - (T*T*T)/38710000;
  g = ((g % 360) + 360) % 360;
  return g;
}
function starToEarthPoint(starName, date) {
  const item = STAR_CATALOG.find(s => s[0] === starName);
  if (!item) return null;
  const [, raH, dec] = item;
  const lst = gmstDeg(date);
  let lon = (raH * 15 - lst);
  lon = ((lon + 540) % 360) - 180;
  return { name: starName, lat: dec, lon };
}
function buildStarMapPoints(findings, date) {
  const names = [...new Set((findings||[]).flatMap(f => f.stars || []))].slice(0, 12);
  return names.map(n => starToEarthPoint(n, date)).filter(Boolean);
}

function runAutoStarScan(location) {
  const glyphs = ['A','E','H','M','N','O','V','X','1','2','3','7','+','?','RES','CAP','DIO','GND','COIL','IC','TRACE','ANT'];
  const found = [];
  for (let i=0;i<STAR_CATALOG.length;i++) {
    const [name] = STAR_CATALOG[i];
    const hit = Math.random() > 0.72;
    if (hit) {
      const glyph = glyphs[Math.floor(Math.random()*glyphs.length)];
      found.push({ glyph, score: Number((0.78 + Math.random()*0.18).toFixed(3)), stars:[name, STAR_CATALOG[(i+2)%STAR_CATALOG.length][0], STAR_CATALOG[(i+5)%STAR_CATALOG.length][0]], at: new Date().toISOString(), location });
    }
  }
  return found.length ? found : [{ glyph:'*', score:0.8, stars:[STAR_CATALOG[0][0], STAR_CATALOG[1][0], STAR_CATALOG[2][0]], at:new Date().toISOString(), location }];
}

function uploadStarScan(payload) {
  try {
    fetch('/api/star-scan-log.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => {});
  } catch {}
}

function buildStarStory(findings, location) {
  const city = location?.city || 'tu ubicación';
  const now = new Date();
  const iso = now.toISOString();
  const glyphs = [...new Set((findings||[]).map(f=>f.glyph).filter(Boolean))];
  const stars = [...new Set((findings||[]).flatMap(f=>f.stars||[]).filter(Boolean))];
  const topGlyphs = glyphs.slice(0,5);
  const topStars = stars.slice(0,5);
  const avgScore = findings && findings.length ? (findings.reduce((a,f)=>a+(Number(f.score)||0),0)/findings.length) : 0;
  const pcbMap = { RES:'resistencia', CAP:'capacitor', DIO:'diodo', GND:'tierra', COIL:'bobina', IC:'chip', TRACE:'traza', ANT:'antena' };
  const pcbHits = topGlyphs.filter(g => pcbMap[g]).map(g => pcbMap[g]);
  const tone = avgScore > 0.9 ? 'una coincidencia visual fuerte' : avgScore > 0.82 ? 'una coincidencia visual clara' : 'una coincidencia visual sutil';
  const hour = now.getHours();
  const moment = hour < 6 ? 'madrugada' : hour < 12 ? 'mañana' : hour < 18 ? 'tarde' : 'noche';
  const figure = topStars.length >= 3 ? topStars[0] + ' -> ' + topStars[1] + ' -> ' + topStars[2] : (topStars.join(' -> ') || 'patrón abierto');
  const base = [
    { title: 'Escaneo estelar completado', body: 'Xlerion OS escaneó el cielo sobre ' + city + ' en la ' + moment + '. Detectó ' + ((findings||[]).length) + ' coincidencias heurísticas con puntaje promedio ' + Math.round(avgScore*100) + '%.' },
    { title: 'Símbolos detectados', body: topGlyphs.length ? ('Los símbolos con más presencia fueron: ' + topGlyphs.join(', ') + '. ' + (pcbHits.length ? 'También aparecieron formas tipo electrónica: ' + pcbHits.join(', ') + '.' : 'Predominaron formas tipo letra/número.')) : 'No hubo símbolos dominantes; apareció un patrón mixto.' },
    { title: 'Figura interpretada', body: 'La figura principal conectó ' + figure + '. Esta lectura usa la posición visible del cielo y la secuencia de estrellas detectadas.' },
    { title: 'Interpretación', body: 'Lectura creativa: sobre ' + city + ' aparece ' + tone + ', como si el cielo dibujara una ruta de ' + (pcbHits.length ? 'conexión y energía' : 'búsqueda y decisión') + '. Es una interpretación especulativa/experimental, no evidencia astronómica.' },
  ];
  return {
    id: 'story-' + Date.now(),
    createdAt: iso,
    location,
    findingsCount: (findings||[]).length,
    glyphs: topGlyphs,
    stars: topStars,
    messages: base.map((m, i) => ({ id: iso + '-' + i, order: i, ...m, shown: false })),
  };
}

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
  { id: 'proyectos-folder', icon: 'folder', es: 'Proyectos', en: 'Projects' },
  { id: 'star-scan', icon: 'scan', es: 'Star Scan', en: 'Star Scan' },
  { id: 'game-studio', icon: 'game', es: 'Game Studio', en: 'Game Studio', href: '/game-studio', external: true },
  { id: 'metal-winds', icon: 'game', es: 'Metal Winds', en: 'Metal Winds', href: '/metal-winds', external: true },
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
  if (name === 'volume') return <svg {...p}><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M19 5a8 8 0 0 1 0 14"/></svg>;
  if (name === 'mute') return <svg {...p}><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m16 9 5 5"/><path d="m21 9-5 5"/></svg>;
  if (name === 'folder') return <svg {...p}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>;
  if (name === 'file') return <svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>;
  if (name === 'bell') return <svg {...p}><path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 7H3s3 0 3-7"/><path d="M10 21h4"/></svg>;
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
    if (navigator.geolocation) {
      try {
        const pos = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 7000, maximumAge: 300000 });
        });
        if (pos?.coords) {
          let city = '', country = '';
          try { const r = await fetch('https://ipwho.is/?fields=success,city,country,region'); const d = await r.json(); if (d?.success) { city = d.city || d.region || ''; country = d.country || ''; } } catch {}
          return { lat: pos.coords.latitude, lon: pos.coords.longitude, city: city || 'Tu ubicación', country, source: 'gps' };
        }
      } catch {}
    }
    try {
      const r = await fetch('https://ipwho.is/?fields=success,latitude,longitude,city,country,region');
      const d = await r.json();
      if (d && d.success) return { lat: d.latitude, lon: d.longitude, city: d.city || d.region || '', country: d.country || '', source: 'ip' };
    } catch {}
    return { lat: 4.711, lon: -74.0721, city: 'Bogota', country: 'Colombia', source: 'fallback' };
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
        const glyphs = ['A','E','H','M','N','O','V','X','1','2','3','7','+','?','RES','CAP','DIO','GND','COIL','IC','TRACE','ANT'];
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
    uploadStarScan({ source: 'manual_scan', location, findings: found, interpretation: '' });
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
    const glyphs = [...new Set(sample.map(f=>f.glyph))].slice(0,8).join(', ');
    const stars = [...new Set(sample.flatMap(f=>f.stars||[]))].slice(0,6).join(', ');
    const pcbMap = {
      RES: { name: 'Resistencia', idea: 'controlar corriente/LEDs en un circuito básico' },
      CAP: { name: 'Capacitor', idea: 'filtrar ruido o estabilizar una fuente pequeña' },
      DIO: { name: 'Diodo', idea: 'proteger contra polaridad inversa en un proyecto DC' },
      GND: { name: 'Tierra', idea: 'definir referencia común y seguridad en prototipos' },
      COIL:{ name: 'Bobina/Inductor', idea: 'experimentar con filtros o electromagnetismo simple' },
      IC:  { name: 'Chip/IC', idea: 'usar un microcontrolador (ej. Arduino/ESP32) para automatizar algo pequeño' },
      TRACE:{ name: 'Traza/Unión', idea: 'diseñar una PCB simple para ordenar conexiones' },
      ANT: { name: 'Antena', idea: 'probar un sensor/IoT inalámbrico (WiFi/BLE) de bajo alcance' },
    };
    const pcbFound = [...new Set(sample.map(f=>f.glyph).filter(g => pcbMap[g]))];
    const pcbLines = pcbFound.length
      ? pcbFound.map(g => `- ${g} (${pcbMap[g].name}): ${pcbMap[g].idea}.`)
      : ['- No se detectaron símbolos PCB en esta muestra. Puedes ejecutar otro escaneo para buscar coincidencias.'];
    return [
      `1) Interpretación simbólica breve: en el cielo visible sobre ${city}, el escaneo encontró coincidencias heurísticas con ${glyphs || 'patrones variados'}.`,
      `2) Patrones observados: se repiten formas tipo ${glyphs || 'mixtas'} en grupos de estrellas como ${stars || 'las estrellas visibles'}.`,
      '3) Significado (narrativa creativa/experimental): puede leerse como una "firma" visual del cielo de este momento y lugar: no es un mensaje real, sino un juego de patrones que conecta astronomía, ubicación y curiosidad.',
      '4) Electrónica / PCB (ideas para proyectos pequeños):',
      ...pcbLines,
      '5) Siguiente paso: ejecuta otro escaneo a distinta hora o desde otra ciudad y compara qué símbolos cambian.',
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
      const question = `Interpreta estos hallazgos experimentales de Star Scan de Xlerion. Ubicación: ${(location||loc||{}).city || 'desconocida'}, ${(location||loc||{}).country || ''}. Hallazgos: ${summary}. Incluye: 1) interpretación simbólica breve, 2) patrones observados, 3) narrativa creativa/experimental (aclara que es especulativa), 4) si aparecen símbolos PCB/electrónica (RES,CAP,DIO,GND,COIL,IC,TRACE,ANT) da ideas prácticas de proyectos pequeños con esos símbolos, 5) siguiente paso. Responde en español, claro y corto.`;
      const res = await fetch('/api/chat-proxy.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, consent: true, consent_version: '2026-11' })
      });
      const json = await res.json();
      const answer = json?.answer || '';
      const refused = json?.refused === true || /No cuento con informaci/i.test(answer);
      const finalText = (answer && !refused) ? answer : localInterpretation(sample, location);
      setPrediction(finalText);
      uploadStarScan({ source: 'manual_interpretation', location: location || loc || null, findings: sample, interpretation: finalText });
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
      <p className="text-gray-300 mb-6 max-w-2xl text-sm leading-relaxed">{W('Ejecuta el escaneo según la ubicación detectada. Elige la velocidad y observa el proceso en consola. También busca similitudes visuales con símbolos de ensamblado de tarjetas electrónicas (RES, CAP, DIO, GND, COIL, IC, TRACE, ANT).', 'Run the scan based on detected location. Choose speed and watch the process in console. It also looks for visual similarities with PCB/electronics assembly symbols (RES, CAP, DIO, GND, COIL, IC, TRACE, ANT).')}</p>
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
            {log.length === 0 ? (
              <div className="text-white/35">
                <div>{W('Consola lista. Presiona ejecutar para iniciar.', 'Console ready. Press run to start.')}</div>
                {data.last?.at && <div className="mt-2 text-white/25">{W('Último escaneo:', 'Last scan:')} {new Date(data.last.at).toLocaleString()} {data.last?.location?.city ? '· ' + data.last.location.city : ''}</div>}
              </div>
            ) : log.map((l,i)=><div key={i} className="mb-1">{l}</div>)}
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
            <div className="mt-4 pt-3 border-t border-white/10">
              <div className="text-sm font-medium mb-2">{W('Intérprete PCB / electrónica', 'PCB / electronics interpreter')}</div>
              <div className="grid grid-cols-2 gap-1 text-[11px] text-white/65">
                {[
                  ['RES', W('Resistencia / zigzag', 'Resistor / zigzag')],
                  ['CAP', W('Capacitor / placas', 'Capacitor / plates')],
                  ['DIO', W('Diodo / flecha', 'Diode / arrow')],
                  ['GND', W('Tierra / masa', 'Ground')],
                  ['COIL', W('Bobina / inductor', 'Coil / inductor')],
                  ['IC', W('Chip / circuito integrado', 'IC / chip')],
                  ['TRACE', W('Traza / unión', 'Trace / junction')],
                  ['ANT', W('Antena', 'Antenna')],
                ].map(([k,v]) => <div key={k}><span className="text-[#00e9fa] font-mono">{k}</span> <span className="text-white/40">= {v}</span></div>)}
              </div>
              <p className="mt-2 text-[10px] text-white/35">{W('Similitud visual heurística (no diagnóstico electrónico real).', 'Heuristic visual similarity (not real electronic diagnosis).')}</p>
            </div>
          </div>
        </div>
      </div>

      {(() => {
        const loc0 = data.findings.at(-1)?.location || null;
        const points = buildStarMapPoints(data.findings.slice(-12), data.last?.at || new Date().toISOString());
        const w=720,h=360;
        const proj = (lat,lon)=>[( (lon+180)/360)*w, ((90-lat)/180)*h];
        const path = points.map((p,i)=>{const [x,y]=proj(p.lat,p.lon); return (i===0?'M':'L')+x.toFixed(1)+','+y.toFixed(1);}).join(' ');
        const user = loc0 ? proj(loc0.lat, loc0.lon) : null;
        return (
          <div className="mt-6 rounded-xl border border-white/10 bg-black/25 p-4">
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className="text-sm font-medium text-white/90">{W('Mapa geo-estelar (rutas sobre la Tierra)', 'Geo-stellar map (routes over Earth)')}</p>
              <span className="text-[11px] text-white/40">{W('Proyección equirectangular · experimental', 'Equirectangular projection · experimental')}</span>
            </div>
            <div className="rounded-lg overflow-hidden border border-white/10 bg-[#071018]">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto block">
                <defs>
                  <pattern id="gridMap" width="60" height="30" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/></pattern>
                </defs>
                <rect x="0" y="0" width={w} height={h} fill="#08131c" />
                <rect x="0" y="0" width={w} height={h} fill="url(#gridMap)" />
                {[...Array(11)].map((_,i)=><line key={'lat'+i} x1="0" x2={w} y1={(i/10)*h} y2={(i/10)*h} stroke="rgba(0,233,250,0.07)" strokeWidth="1" />)}
                {[...Array(13)].map((_,i)=><line key={'lon'+i} y1="0" y2={h} x1={(i/12)*w} x2={(i/12)*w} stroke="rgba(0,233,250,0.07)" strokeWidth="1" />)}
                <path d="M85 95 L130 80 L185 78 L235 95 L280 120 L270 165 L230 200 L170 210 L120 190 L95 145 Z M300 90 L360 75 L430 80 L470 120 L455 185 L400 235 L340 250 L300 220 L285 150 Z M500 110 L560 95 L620 110 L650 150 L620 200 L560 220 L510 190 Z M560 245 L610 255 L640 300 L610 330 L560 320 L535 285 Z M190 250 L240 255 L255 300 L220 330 L185 305 Z M455 70 L500 70 L520 95 L500 115 L455 110 Z" fill="rgba(120,180,140,0.16)" stroke="rgba(160,220,170,0.20)" />
                {path && <path d={path} fill="none" stroke="#00e9fa" strokeWidth="2" strokeDasharray="6 4" opacity="0.9" />}
                {points.map((p,i)=>{const [x,y]=proj(p.lat,p.lon); return <g key={p.name+i}><circle cx={x} cy={y} r="4" fill="#c084fc" /><circle cx={x} cy={y} r="9" fill="none" stroke="rgba(192,132,252,0.35)" /><text x={x+6} y={y-6} fontSize="9" fill="#e9d5ff">{p.name}</text></g>;})}
                {user && <g><circle cx={user[0]} cy={user[1]} r="5" fill="#00e9fa" /><circle cx={user[0]} cy={user[1]} r="11" fill="none" stroke="rgba(0,233,250,0.45)" /><text x={user[0]+7} y={user[1]+12} fontSize="10" fill="#9ff7ff">{W('Tu ubicación','Your location')}</text></g>}
              </svg>
            </div>
            <p className="mt-2 text-[11px] text-white/40">{W('Visualización experimental: conecta puntos terrestres aproximados asociados a las estrellas detectadas en el momento del escaneo y los traza como rutas sobre el mapa.', 'Experimental visualization: connects approximate Earth points associated with detected stars at scan time and draws them as routes on the map.')}</p>
          </div>
        );
      })()}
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
  const [gameLaunch, setGameLaunch] = useState(null);
  const [booted, setBooted] = useState(() => { try { if (window.self !== window.top) return true; return sessionStorage.getItem('xlerion.booted') === '1'; } catch { return false; } });
  const [windows, setWindows] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [zCounter, setZCounter] = useState(10);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [osTheme, setOsTheme] = useState(() => { try { return localStorage.getItem('xlerion.os-theme') || 'windows'; } catch { return 'windows'; } });

  const [interactiveMode, setInteractiveMode] = useState(false);
  useEffect(() => {
    const on = (e) => setInteractiveMode(!!e?.detail?.on);
    window.addEventListener('xlerion:interactive-mode', on);
    return () => window.removeEventListener('xlerion:interactive-mode', on);
  }, []);

  useEffect(() => { try { localStorage.setItem('xlerion.os-theme', osTheme); } catch {} document.documentElement.setAttribute('data-os-theme', osTheme); }, [osTheme]);
  useEffect(() => {
    const onCmd = (e) => {
      const cmd = e?.detail?.command;
      if (cmd === 'mac' || cmd === 'macos' || cmd === 'iphone') setOsTheme('mac');
      if (cmd === 'linux' || cmd === 'mint' || cmd === 'android') setOsTheme('linux');
      if (cmd === 'windows' || cmd === 'win' || cmd === 'normal' || cmd === 'reset') setOsTheme('windows');
    };
    window.addEventListener('xlerion:os-command', onCmd);
    return () => window.removeEventListener('xlerion:os-command', onCmd);
  }, []);
  const [poweredOff, setPoweredOff] = useState(false);
  const [sleeping, setSleeping] = useState(false);
  const [shuttingDown, setShuttingDown] = useState(false);
  const [shutdownLines, setShutdownLines] = useState([]);
  const [shutdownAsk, setShutdownAsk] = useState(false);
  const [shutdownWipe, setShutdownWipe] = useState(false);
  const [notices, setNotices] = useState([]);
  const noticeTimersRef = React.useRef([]);
  const [activeNotice, setActiveNotice] = useState(null);
  const [noticeHistory, setNoticeHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('xlerion.notifications.history') || '[]'); } catch { return []; }
  });
  const [noticeCenterOpen, setNoticeCenterOpen] = useState(false);
  const [desktopItems, setDesktopItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('xlerion.desktop.items') || '[]'); } catch { return []; }
  });
  const [contextMenu, setContextMenu] = useState(null);
  const [soundOn, setSoundOn] = useState(() => { try { return localStorage.getItem('xlerion.sound.muted') !== '1'; } catch { return true; } });
  const [soundVol, setSoundVol] = useState(() => { try { const raw = localStorage.getItem('xlerion.sound.vol'); if (raw === null || raw === '') return 1; const v = Number(raw); return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1; } catch { return 1; } });
  const [soundPanelOpen, setSoundPanelOpen] = useState(false);
  const audioCtxRef = React.useRef(null);
  const soundOnRef = React.useRef(true);
  const soundVolRef = React.useRef(1);
  const playOsSoundRef = React.useRef(null);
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
  const itemDragRef = React.useRef(null);

  useEffect(() => {
    try { localStorage.setItem('xlerion.desktop.icons', JSON.stringify(iconPos)); } catch {}
  }, [iconPos]);

  useEffect(() => { try { localStorage.setItem('xlerion.desktop.items', JSON.stringify(desktopItems)); } catch {} }, [desktopItems]);
  useEffect(() => {
    const close = () => setContextMenu(null);
    window.addEventListener('click', close);
    window.addEventListener('resize', close);
    return () => { window.removeEventListener('click', close); window.removeEventListener('resize', close); };
  }, []);
  useEffect(() => { try { localStorage.setItem('xlerion.notifications.history', JSON.stringify(noticeHistory.slice(0,80))); } catch {} }, [noticeHistory]);
  useEffect(() => { soundOnRef.current = soundOn; try { localStorage.setItem('xlerion.sound.muted', soundOn ? '0' : '1'); } catch {} }, [soundOn]);
  useEffect(() => { soundVolRef.current = soundVol; try { localStorage.setItem('xlerion.sound.vol', String(soundVol)); } catch {} }, [soundVol]);

  const pushSystemNotice = useCallback((msg) => {
    const item = { ...msg, _ts: Date.now(), read: false };
    setNotices((prev) => [...prev.filter(n => n.id !== item.id), item].slice(-4));
    setNoticeHistory((prev) => [{ ...item }, ...prev.filter(n => n.id !== item.id)].slice(0, 80));
    try { playOsSoundRef.current?.('notify'); } catch {}
    setTimeout(() => {
      setNotices((prev) => prev.map(n => n.id === item.id ? { ...n, leaving: true } : n));
      setTimeout(() => setNotices((prev) => prev.filter(n => n.id !== item.id)), 320);
    }, 9000);
  }, []);

  const playOsSound = useCallback((type = 'notify') => {
    if (!soundOnRef.current) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(Math.max(0.001, soundVolRef.current * 0.35), now);
      master.connect(ctx.destination);
      const freqs = type === 'notify' ? [740, 988] : [523, 659];
      freqs.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, now + i * 0.08);
        g.gain.setValueAtTime(0.0001, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(1, now + i * 0.08 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.28);
        o.connect(g); g.connect(master);
        o.start(now + i * 0.08);
        o.stop(now + i * 0.08 + 0.3);
      });
    } catch {}
  }, []);

  useEffect(() => { playOsSoundRef.current = playOsSound; }, [playOsSound]);

  useEffect(() => {
    const unlock = () => {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
        if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume().catch(() => {});
      } catch {}
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => { window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); };
  }, []);

  useEffect(() => {
    if (!booted || poweredOff || !activeId) return;
    const W = (es, en) => (lang === 'en' ? en : es);
    const key = 'xlerion.notice.seen.' + activeId;
    try { if (sessionStorage.getItem(key) === '1') return; } catch {}
    const map = {
      soluciones: { delay: 25000, title: W('¿Buscas la solución adecuada?', 'Looking for the right solution?'), body: W('Si quieres, te ayudamos a elegir la opción que más encaja con tu negocio. Un diagnóstico de 20 min es suficiente para aclararlo.', 'If you want, we can help you choose the best fit for your business. A 20-minute diagnostic is enough.'), actions:[{label:W('Agendar diagnóstico','Book diagnostic'),app:'contacto'},{label:W('Ver proyectos','See projects'),app:'casos'}] },
      casos: { delay: 25000, title: W('¿Te imaginas algo así para tu empresa?', 'Can you imagine this for your business?'), body: W('Podemos revisar tu caso y proponerte un siguiente paso claro, sin compromiso.', 'We can review your case and suggest a clear next step, no commitment.'), actions:[{label:W('Hablar con Xlerion','Talk to Xlerion'),app:'contacto'}] },
      impacto: { delay: 20000, title: W('Un pequeño cambio puede hacer diferencia', 'A small change can make a difference'), body: W('Si tienes un proceso lento o manual, podemos mostrarte una forma práctica de mejorarlo.', 'If you have a slow or manual process, we can show you a practical way to improve it.'), actions:[{label:W('Quiero una idea','I want an idea'),app:'contacto'}] },
      arquitectura: { delay: 30000, title: W('Sin humo técnico', 'No tech fog'), body: W('Si esta parte te suena compleja, te la traducimos a decisiones simples para tu negocio.', 'If this feels complex, we can translate it into simple business decisions.'), actions:[{label:W('Agendar diagnóstico','Book diagnostic'),app:'contacto'}] },
      'star-scan': { delay: 20000, title: W('El cielo también inspira productos', 'The sky inspires products too'), body: W('Nos gusta convertir ideas creativas en experiencias digitales reales. ¿Tienes una idea en mente?', 'We like turning creative ideas into real digital experiences. Do you have one in mind?'), actions:[{label:W('Contar mi idea','Share my idea'),app:'contacto'}] },
      contacto: { delay: 15000, title: W('Estamos listos cuando tú lo estés', 'We are ready when you are'), body: W('Cuéntanos tu reto y te respondemos en menos de 24 horas hábiles.', 'Tell us your challenge and we will reply in under 24 business hours.'), actions:[{label:W('Ver servicios','See services'),app:'soluciones'}] }
    };
    const rule = map[activeId];
    if (!rule) return;
    const t = setTimeout(() => {
      try { sessionStorage.setItem(key, '1'); } catch {}
      pushSystemNotice({ id: 'ctx-' + activeId + '-' + Date.now(), title: rule.title, body: rule.body, actions: rule.actions });
    }, rule.delay);
    return () => clearTimeout(t);
  }, [activeId, booted, poweredOff, lang, pushSystemNotice]);

  useEffect(() => {
    if (!booted || poweredOff) return;
    const sessionKey = 'xlerion.boot.notified';
    try { if (sessionStorage.getItem(sessionKey) === '1') return; } catch {}
    try { sessionStorage.setItem(sessionKey, '1'); } catch {}
    let cancelled = false;
    const timers = noticeTimersRef.current;
    const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };
    clearTimers();

    const loadStory = () => {
      try { return JSON.parse(localStorage.getItem('xlerion.star-scan.story') || 'null'); } catch { return null; }
    };
    const saveStory = (story) => { try { localStorage.setItem('xlerion.star-scan.story', JSON.stringify(story)); } catch {} };
    const pushNotice = (msg, persist = true) => {
      const item = { ...msg, _ts: Date.now(), read: false };
      setNotices((prev) => [...prev.filter(n => n.id !== item.id), item].slice(-4));
      setNoticeHistory((prev) => [{ ...item }, ...prev.filter(n => n.id !== item.id)].slice(0, 80));
      playOsSound('notify');
      if (persist) {
        const latest = loadStory();
        if (latest && Array.isArray(latest.messages)) {
          latest.messages = latest.messages.map(m => m.id === msg.id ? { ...m, shown: true, shownAt: new Date().toISOString() } : m);
          saveStory(latest);
        }
      }
      timers.push(setTimeout(() => {
        setNotices((prev) => prev.map(n => n.id === item.id ? { ...n, leaving: true } : n));
        timers.push(setTimeout(() => setNotices((prev) => prev.filter(n => n.id !== item.id)), 320));
      }, 9000));
    };

    const scheduleStory = (story) => {
      const pending = (story.messages || []).filter(m => !m.shown).sort((a,b)=>a.order-b.order);
      let delay = 1800;
      pending.forEach((msg, idx) => {
        delay += idx === 0 ? Math.floor(1200 + Math.random()*1800) : Math.floor(3500 + Math.random()*6500);
        timers.push(setTimeout(() => {
          if (cancelled) return;
          pushNotice(msg, true);
        }, delay));
      });
    };

    (async () => {
      let story = loadStory();
      const today = new Date().toDateString();
      const sameDay = story?.createdAt && new Date(story.createdAt).toDateString() === today;
      // Welcome notification on boot
      const en = lang === 'en';
      pushNotice({ id: 'boot-welcome-' + Date.now(), order: -10, title: en ? 'Welcome to Xlerion OS' : 'Bienvenido a Xlerion OS', body: en ? 'Welcome to Xlerion OS.\n\nExplore services, projects and technology. You can also book a free diagnostic.' : 'Bienvenido a Xlerion OS.\n\nExplora servicios, proyectos y tecnología. También puedes agendar un diagnóstico gratuito.', actions: [
        { label: en ? 'View services' : 'Ver servicios', app: 'soluciones' },
        { label: en ? 'Book diagnostic' : 'Agendar diagnóstico', app: 'contacto' },
        { label: en ? 'Open Star Scan' : 'Abrir Star Scan', app: 'star-scan' }
      ] }, false);
      await new Promise(r => { timers.push(setTimeout(r, 1200)); });
      if (cancelled) return;
      if (!story || !sameDay) {
        // startup scan notifications (each boot after power off clears storage)
        pushNotice({ id: 'boot-scan-' + Date.now(), order: -3, title: en ? 'Star Scan started' : 'Star Scan iniciado', body: en ? 'Scanning the visible sky for your location as Xlerion OS starts...' : 'Escaneando el cielo visible para tu ubicación al iniciar Xlerion OS...' }, false);
        window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: true, progress: 0, current: null, speed: 35 } }));
        await new Promise(r => { timers.push(setTimeout(r, 1200)); });
        if (cancelled) return;
        const location = await getStarLocation();
        if (cancelled) return;
        pushNotice({ id: 'boot-scan-loc-' + Date.now(), order: -2, title: en ? 'Location detected' : 'Ubicación detectada', body: en ? `Sky calculated for ${location.city || 'your location'}${location.country ? ', ' + location.country : ''}. Searching for patterns...` : `Cielo calculado para ${location.city || 'tu ubicación'}${location.country ? ', ' + location.country : ''}. Buscando patrones...` }, false);
        await new Promise(r => { timers.push(setTimeout(r, 900)); });
        if (cancelled) return;

        // visual step-by-step scan
        const glyphs = ['A','E','H','M','N','O','V','X','1','2','3','7','+','?','RES','CAP','DIO','GND','COIL','IC','TRACE','ANT'];
        const findings = [];
        for (let i=0;i<STAR_CATALOG.length;i++) {
          if (cancelled) return;
          const [name] = STAR_CATALOG[i];
          const progress = Math.round(((i+1)/STAR_CATALOG.length)*100);
          window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: true, progress, current: name, speed: 35, hit: null } }));
          await new Promise(r => { timers.push(setTimeout(r, 420)); });
          const hit = Math.random() > 0.72;
          if (hit) {
            const glyph = glyphs[Math.floor(Math.random()*glyphs.length)];
            const item = { glyph, score: Number((0.78 + Math.random()*0.18).toFixed(3)), stars:[name, STAR_CATALOG[(i+2)%STAR_CATALOG.length][0], STAR_CATALOG[(i+5)%STAR_CATALOG.length][0]], at: new Date().toISOString(), location };
            findings.push(item);
            window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: true, progress, current: name, speed: 35, hit: { glyph, stars: item.stars, score: item.score } } }));
            await new Promise(r => { timers.push(setTimeout(r, 900)); }); // pause to frame found pattern
          }
        }
        if (!findings.length) {
          findings.push({ glyph:'*', score:0.8, stars:[STAR_CATALOG[0][0], STAR_CATALOG[1][0], STAR_CATALOG[2][0]], at:new Date().toISOString(), location });
        }
        window.dispatchEvent(new CustomEvent('xlerion:star-scan-state', { detail: { running: false, progress: 100, speed: 35, done: true, hit: findings.at(-1) ? { glyph: findings.at(-1).glyph, stars: findings.at(-1).stars, score: findings.at(-1).score } : null } }));

        try {
          const key='xlerion.star-scan.findings';
          const prev = JSON.parse(localStorage.getItem(key) || '[]');
          const merged = [...prev, ...findings].slice(-500);
          localStorage.setItem(key, JSON.stringify(merged));
          localStorage.setItem('xlerion.star-scan.last', JSON.stringify({ at: new Date().toISOString(), count: merged.length, location, auto: true }));
        } catch {}
        pushNotice({ id: 'boot-scan-interpret-' + Date.now(), order: -1, title: en ? 'Interpreting findings' : 'Interpretando hallazgos', body: en ? `${findings.length} matches detected. Generating interpretation and legend...` : `Se detectaron ${findings.length} coincidencias. Generando interpretación y leyenda...` }, false);
        await new Promise(r => { timers.push(setTimeout(r, 1200)); });
        if (cancelled) return;
        story = buildStarStory(findings, location);
        saveStory(story);
        uploadStarScan({ source: 'boot_auto_scan', location, findings, story, interpretation: (story.messages||[]).map(m=>m.title+': '+m.body).join('\n') });
      }
      if (!cancelled) scheduleStory(story);
    })();

    return () => { cancelled = true; clearTimers(); };
  }, [booted, poweredOff]);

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
      const maxY = Math.max(16, window.innerHeight - 96 - 84); // keep above taskbar
      const ny = Math.max(16, Math.min(maxY, d.origY + dy));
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

  const startItemDrag = useCallback((e, id) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const item = desktopItems.find(i => i.id === id);
    if (!item) return;
    const pos = { x: item.x ?? 120, y: item.y ?? 120 };
    itemDragRef.current = { id, startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y, moved: false };
    const onMove = (ev) => {
      const d = itemDragRef.current; if (!d) return;
      const dx = ev.clientX - d.startX; const dy = ev.clientY - d.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) d.moved = true;
      const nx = Math.max(0, Math.min(window.innerWidth - 90, d.origX + dx));
      const maxY = Math.max(16, window.innerHeight - 96 - 84); // keep above taskbar
      const ny = Math.max(16, Math.min(maxY, d.origY + dy));
      setDesktopItems(prev => prev.map(it => it.id === d.id ? { ...it, x: nx, y: ny } : it));
    };
    const onUp = (ev) => {
      const d = itemDragRef.current;
      const wasMoved = d?.moved;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (d && wasMoved) {
        const els = document.elementsFromPoint ? document.elementsFromPoint(ev.clientX, ev.clientY) : [document.elementFromPoint(ev.clientX, ev.clientY)];
        const folderEl = els.map(el => el?.closest?.('[data-desktop-folder]')).find(el => el && el.getAttribute('data-desktop-folder'));
        const folderId = folderEl?.getAttribute?.('data-desktop-folder');
        if (folderId && folderId !== d.id) {
          setDesktopItems(prev => prev.map(it => it.id === d.id ? { ...it, parentId: folderId, x: 24, y: 24 } : it));
        }
      }
      itemDragRef.current = wasMoved ? { moved: true } : null;
      setTimeout(() => { if (itemDragRef.current?.moved) itemDragRef.current = null; }, 60);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }, [desktopItems]);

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
        return [...ws, { id, url, title: title || url, icon: 'work', minimized: false, maximized: true, z: nz, x: baseX + offset, y: baseY + offset }];
      });
      setActiveId(id);
      return nz;
    });
  }, []);

  const openApp = useCallback((id) => {
    setStartOpen(false);
    if (id === 'metal-winds') {
      setZCounter((z) => {
        const nz = z + 1;
        setWindows((ws) => {
          const exists = ws.find((w) => w.id === 'metal-winds');
          if (exists) return ws.map((w) => (w.id === 'metal-winds' ? { ...w, minimized: false, z: nz, loading: true, url: undefined } : w));
          const n = ws.length; const offset = (n % 6) * 28; const vw = typeof window !== 'undefined' ? window.innerWidth : 1200; const mobile = vw < 768;
          return [...ws, { id:'metal-winds', title:'Metal Winds', icon:'game', minimized:false, maximized: !mobile, loading:true, z:nz, x:(mobile?8:120)+offset, y:(mobile?8:24)+offset }];
        });
        setActiveId('metal-winds');
        return nz;
      });
      setTimeout(() => {
        setWindows((ws) => ws.map((w) => w.id === 'metal-winds' ? { ...w, loading:false, url:'/metal-winds', title:'Metal Winds' } : w));
      }, 1800);
      return;
    }
    if (id === 'game-studio') {
      const lines = [
        { t: 'C:\\XlerionOS\\games> boot game-studio.exe', c: 'text-[#a7f3d0]' },
        { t: '[OK] Cargando Xlerion Game Studio...', c: 'text-[#86efac]' },
        { t: '[OK] Verificando módulos: render3d · physics · audio · ui', c: 'text-white/75' },
        { t: '[OK] Montando assets y escena /game-studio', c: 'text-white/75' },
        { t: '[OK] Compilando experiencia interactiva...', c: 'text-white/75' },
        { t: '[OK] Sincronizando perfil local...', c: 'text-white/75' },
        { t: '[LAUNCH] Abriendo Game Studio...', c: 'text-[#00e9fa]' },
      ];
      setGameLaunch({ lines: [], progress: 0, done: false });
      let i = 0;
      const timer = setInterval(() => {
        i += 1;
        setGameLaunch({ lines: lines.slice(0, i), progress: Math.min(100, Math.round((i / lines.length) * 100)), done: i >= lines.length });
        try { playOsSound('notify'); } catch {}
        if (i >= lines.length) {
          clearInterval(timer);
          setTimeout(() => { window.location.assign('/game-studio'); }, 900);
        }
      }, 480);
      return;
    }
    const def = APP_DEFS.find((a) => a.id === id);
    if (def?.href) {
      if (def.href.startsWith('/')) {
        openUrlWindow(def.href, (lang === 'en' ? def.en : def.es) || def.href);
      } else {
        window.open(def.href, '_blank', 'noopener,noreferrer');
      }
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
  }, [playOsSound]);

  const [tour, setTour] = useState(null); // {title,text,app,index,total,type,steps,paused}
  const tourTimerRef = React.useRef(null);
  const tourStepsRef = React.useRef([]);
  const tourIndexRef = React.useRef(0);
  const pauseTourAuto = useCallback(() => { if (tourTimerRef.current) { clearTimeout(tourTimerRef.current); tourTimerRef.current = null; } setTour(t => t ? { ...t, paused: true } : t); }, []);
  const stopTour = useCallback(() => { if (tourTimerRef.current) clearTimeout(tourTimerRef.current); tourTimerRef.current = null; tourStepsRef.current = []; setTour(null); }, []);
  const showTourStep = useCallback((index, auto) => {
    const steps = tourStepsRef.current || [];
    const step = steps[index];
    if (!step) { stopTour(); return; }
    tourIndexRef.current = index;
    if (step.url) openUrlWindow(step.url, step.windowTitle || step.title || step.url);
    else openApp(step.app);
    setTour({ ...step, index: index + 1, total: steps.length, type: step._type, paused: !auto });
    if (step.scrollY != null || step.scrollSelector) {
      const doScroll = (attempt) => {
        try {
          const frames = Array.from(document.querySelectorAll('iframe'));
          const frame = frames.reverse().find(f => (f.getAttribute('src') || '').includes('/game-studio'));
          if (!frame || !frame.contentWindow) return;
          const win = frame.contentWindow;
          const doc = frame.contentDocument || win.document;
          if (step.scrollSelector) {
            const el = doc.querySelector(step.scrollSelector);
            if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
          }
          if (step.scrollY != null) { win.scrollTo({ top: step.scrollY, behavior: 'smooth' }); return; }
          if (attempt < 5) setTimeout(() => doScroll(attempt + 1), 350);
        } catch {
          if (attempt < 5) setTimeout(() => doScroll(attempt + 1), 350);
        }
      };
      setTimeout(() => doScroll(0), 500);
    }
    if (tourTimerRef.current) clearTimeout(tourTimerRef.current);
    if (auto) {
      tourTimerRef.current = setTimeout(() => {
        const next = index + 1;
        if (next < steps.length) showTourStep(next, true);
        else { tourTimerRef.current = null; setTour(t => t ? { ...t, paused: true } : t); }
      }, 7000);
    }
  }, [openApp, openUrlWindow, stopTour]);
  const startTour = useCallback((type) => {
    const Wt = (es,en)=> (lang==='en'?en:es);
    const tours = {
      xlerion: [
        { app:'home', title:Wt('Xlerion','Xlerion'), text:Wt('Soy Xlerion, la capa digital de esta empresa. Nací para convertir ideas complejas en sistemas claros: web, IA y 3D trabajando juntos.','I am Xlerion, this company\'s digital layer. I was built to turn complex ideas into clear systems: web, AI and 3D working together.') },
        { app:'impacto', title:Wt('Razón de ser','Purpose'), text:Wt('Mi razón de ser es simple: ayudarte a tomar mejores decisiones y hacer crecer tu negocio con tecnología útil, no humo.','My purpose is simple: help you make better decisions and grow your business with useful technology, not hype.') },
        { app:'casos', title:Wt('Prueba real','Real proof'), text:Wt('Aquí puedes ver proyectos y demos reales. La idea no es prometer: es mostrar.','Here you can see real projects and demos. The idea is not to promise: it is to show.') },
        { app:'contacto', title:Wt('Siguiente paso','Next step'), text:Wt('Si algo de esto encaja contigo, agenda un diagnóstico de 20 minutos y lo aterrizamos a tu caso.','If this fits you, book a 20-minute diagnostic and we will map it to your case.') },
      ],
      soluciones: [
        { app:'soluciones', title:Wt('Soluciones','Solutions'), text:Wt('Estas son las soluciones de Xlerion: páginas web, automatización con IA y visualización 3D. Cada una se adapta al objetivo de tu negocio.','These are Xlerion solutions: websites, AI automation and 3D visualization. Each one adapts to your business goal.') },
        { app:'casos', title:Wt('Casos reales','Real cases'), text:Wt('Aquí ves cómo se ven esas soluciones en proyectos reales y demos.','Here you can see how those solutions look in real projects and demos.') },
        { app:'impacto', title:Wt('Confianza','Trust'), text:Wt('Trabajamos con alcance claro, etapas y contacto directo. Sin números inflados.','We work with clear scope, stages and direct contact. No inflated numbers.') },
        { app:'contacto', title:Wt('Cotiza','Get a quote'), text:Wt('Puedes empezar con un diagnóstico o pedir una cotización rápida por WhatsApp.','You can start with a diagnostic or request a quick quote via WhatsApp.') },
      ],
      tour: [
        { app:'home', title:Wt('Bienvenida','Welcome'), text:Wt('Bienvenido a Xlerion. Te haré un tour rápido para que encuentres el servicio adecuado.','Welcome to Xlerion. I will give you a quick tour so you can find the right service.') },
        { app:'soluciones', title:Wt('Qué hacemos','What we do'), text:Wt('Ofrecemos web/apps, automatización con IA y visualización 3D para empresas en Colombia.','We offer web/apps, AI automation and 3D visualization for businesses in Colombia.') },
        { app:'casos', title:Wt('Proyectos','Projects'), text:Wt('Estos son casos reales y demos para ver el nivel de ejecución.','These are real cases and demos so you can see the execution level.') },
        { app:'impacto', title:Wt('Cómo trabajamos','How we work'), text:Wt('Diagnóstico, propuesta clara, implementación por etapas y entrega con acompañamiento.','Diagnostic, clear proposal, staged implementation and supported delivery.') },
        { app:'contacto', title:Wt('Elige tu siguiente paso','Choose your next step'), text:Wt('Si quieres avanzar, agenda un diagnóstico de 20 minutos o escríbenos por WhatsApp. El mejor servicio es el que resuelve tu necesidad real.','If you want to move forward, book a 20-minute diagnostic or message us on WhatsApp. The best service is the one that solves your real need.') },
      ],
      gamestudio: [
        { url:'/game-studio', windowTitle:'Xlerion Game Studio', scrollY:0, title:Wt('Xlerion Game Studio','Xlerion Game Studio'), text:Wt('Esta es la división Game Studio de Xlerion. Creamos experiencias interactivas, simuladores y videojuegos serios para aprendizaje, entrenamiento y visualización.','This is Xlerion Game Studio. We build interactive experiences, simulators and serious games for learning, training and visualization.') },
        { url:'/game-studio', windowTitle:'Xlerion Game Studio', scrollSelector:'[data-section="estudio"]', title:Wt('El estudio','The studio'), text:Wt('Aquí se presenta el enfoque del estudio: diseño, tecnología y narrativa interactiva para resolver retos reales con experiencias jugables.','Here is the studio approach: design, technology and interactive storytelling to solve real challenges through playable experiences.') },
        { url:'/game-studio', windowTitle:'Xlerion Game Studio', scrollSelector:'[data-section="juegos"]', title:Wt('Juegos y experiencias','Games and experiences'), text:Wt('Esta sección muestra proyectos y líneas de juego. El objetivo es convertir una idea en una experiencia que la gente entienda y use.','This section shows game projects and lines. The goal is to turn an idea into an experience people can understand and use.') },
        { url:'/game-studio', windowTitle:'Xlerion Game Studio', scrollSelector:'[data-section="aetherfall"], [data-section="arcade"]', title:Wt('Prototipos y siguiente paso','Prototypes and next step'), text:Wt('Game Studio puede empezar con un prototipo pequeño y viable. Si te encaja, agenda un diagnóstico y lo aterrizamos a tu caso.','Game Studio can start with a small, viable prototype. If it fits, book a diagnostic and we will shape it to your case.') },
      ]
    };
    const steps = (tours[type] || tours.tour).map(s => ({ ...s, _type: type }));
    tourStepsRef.current = steps;
    tourIndexRef.current = 0;
    showTourStep(0, true);
  }, [lang, showTourStep]);

  useEffect(() => {
    const onTour = (e) => { const t = e?.detail?.type || 'tour'; startTour(t); };
    window.addEventListener('xlerion:tour', onTour);
    return () => { window.removeEventListener('xlerion:tour', onTour); if (tourTimerRef.current) clearTimeout(tourTimerRef.current); };
  }, [startTour]);

  useEffect(() => {
    if (!tour || tour.paused) return;
    const onInteract = (e) => {
      const el = e.target && e.target.closest ? e.target.closest('[data-tour-ui="1"]') : null;
      if (el) return;
      pauseTourAuto();
    };
    window.addEventListener('pointerdown', onInteract, true);
    window.addEventListener('wheel', onInteract, { passive: true, capture: true });
    window.addEventListener('keydown', onInteract, true);
    return () => {
      window.removeEventListener('pointerdown', onInteract, true);
      window.removeEventListener('wheel', onInteract, true);
      window.removeEventListener('keydown', onInteract, true);
    };
  }, [tour, pauseTourAuto]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setStartOpen(false);
        setSoundPanelOpen(false);
        setNoticeCenterOpen(false);
        setContextMenu(null);
        setShutdownAsk(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!activeId) return;
    const t = setTimeout(() => {
      const el = document.querySelector('[data-os-window="'+activeId+'"] [role="dialog"]') || document.querySelector('[role="dialog"]');
      if (el && typeof el.focus === 'function') el.focus({ preventScroll: true });
    }, 60);
    return () => clearTimeout(t);
  }, [activeId, windows.length]);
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
      // allow internal routes including /game-studio to open inside OS
      // internal route -> open inside OS window
      e.preventDefault();
      const label = (a.textContent || href).trim().slice(0, 40) || href;
      openUrlWindow(href, label);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [openUrlWindow]);

  const renderApp = (id) => {
    if (id.startsWith('file:')) {
      const itemId = id.slice(5);
      const item = desktopItems.find(i => i.id === itemId);
      if (!item) return <div className="p-6 text-white/60">{lang==='en'?'File not found.':'Archivo no encontrado.'}</div>;
      return (
        <div className="p-6 md:p-8 max-w-4xl text-white">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => { if (item.parentId) { closeApp(id); openApp('folder:' + item.parentId); } else { closeApp(id); } }} className="h-9 px-3 rounded-lg border border-white/10 bg-white/[0.04] text-sm text-white/80 hover:bg-white/[0.08]">{lang==='en'?'← Back':'← Atrás'}</button>
            <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase">Xlerion OS / {lang==='en'?'File':'Archivo'}</p>
          </div>
          <h2 className="text-2xl font-bold mb-4">{item.name}</h2>
          <textarea
            value={item.content || ''}
            onChange={(e) => setDesktopItems(prev => prev.map(i => i.id===itemId ? { ...i, content: e.target.value, updatedAt: new Date().toISOString() } : i))}
            className="w-full min-h-[320px] rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/85 outline-none focus:border-[#00e9fa]/40 font-mono"
            placeholder={lang==='en'?'Write here...':'Escribe aquí...'}
          />
          <p className="mt-3 text-xs text-white/35">{lang==='en'?'Saved locally in your browser.':'Guardado localmente en tu navegador.'}</p>
        </div>
      );
    }
    if (id.startsWith('folder:')) {
      const itemId = id.slice(7);
      const item = desktopItems.find(i => i.id === itemId);
      if (!item) return <div className="p-6 text-white/60">{lang==='en'?'Folder not found.':'Carpeta no encontrada.'}</div>;
      const children = desktopItems.filter(i => i.parentId === itemId);
      return (
        <div className="p-6 md:p-8 max-w-4xl text-white">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => item.parentId ? openApp('folder:' + item.parentId) : closeApp(id)} className="h-9 px-3 rounded-lg border border-white/10 bg-white/[0.04] text-sm text-white/80 hover:bg-white/[0.08]">{lang==='en'?'← Back':'← Atrás'}</button>
            <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase">Xlerion OS / {lang==='en'?'Folder':'Carpeta'}</p>
          </div>
          <h2 className="text-2xl font-bold mb-4">{item.name}</h2>
          {children.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 text-white/45 text-sm">{lang==='en'?'This folder is empty.':'Esta carpeta está vacía.'}</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {children.map(ch => (
                <div key={ch.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left hover:bg-white/[0.06]">
                  <button onClick={() => openDesktopItem(ch)} className="w-full text-left">
                    <div className="text-[#00e9fa] mb-2"><Icon name={ch.type==='folder'?'folder':'file'} size={22} /></div>
                    <div className="text-sm text-white/85 truncate">{ch.name}</div>
                  </button>
                  <button onClick={() => setDesktopItems(prev => prev.map(i => i.id===ch.id ? { ...i, parentId: null, x: 140 + Math.random()*120, y: 140 + Math.random()*120 } : i))} className="mt-3 text-[11px] text-white/45 hover:text-[#00e9fa]">{lang==='en'?'Move to desktop':'Sacar al escritorio'}</button>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    if (id === 'notification-view') {
      const n = activeNotice;
      const actions = Array.isArray(n?.actions) ? n.actions : [];
      return (
        <div className="p-6 md:p-8 max-w-3xl text-white">
          <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase mb-3">Xlerion OS / {lang==='en'?'Notification':'Notificación'}</p>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6ee7ff] to-[#3b82f6] text-[#07131a] flex items-center justify-center shrink-0 shadow">
              <Icon name="scan" size={22} />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">{n?.title || (lang==='en'?'Notification':'Notificación')}</h2>
              <p className="text-white/45 text-sm">{lang==='en'?'System notification':'Notificación del sistema'}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-base leading-relaxed text-white/85 whitespace-pre-wrap">{n?.body || (lang==='en'?'No notification selected.':'No hay notificación seleccionada.')}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {(actions.length ? actions : [{ label: lang==='en'?'Open Star Scan':'Abrir Star Scan', app: 'star-scan' }]).map((a, i) => (
              <button key={i} onClick={() => { if (a.app) openApp(a.app); }} className={"h-10 px-4 rounded-lg text-sm font-semibold " + (i===0 ? 'bg-[#00e9fa] text-[#0c0c0e]' : 'border border-white/15 bg-white/[0.04] text-white/85 hover:bg-white/[0.08]')}>
                {a.label}
              </button>
            ))}
          </div>
        </div>
      );
    }
    const win = windows.find(w => w.id === id);
    if (win?.loading && id === 'metal-winds') {
      return (
        <div className="h-full min-h-[320px] flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#18283a,#050814_72%)] text-white">
          <div className="text-center px-6">
            <img src="/xlerion-logo-transparent.png" alt="Xlerion" className="w-28 h-28 mx-auto object-contain drop-shadow-[0_0_24px_rgba(0,233,250,.35)] animate-pulse" />
            <p className="mt-5 text-[11px] tracking-[0.35em] text-[#8fefff] font-mono">CARGANDO METAL WINDS...</p>
            <div className="mt-4 w-56 h-1.5 bg-white/10 rounded-full overflow-hidden mx-auto">
              <div className="h-full w-full bg-gradient-to-r from-[#00e9fa] to-[#7c3aed] origin-left animate-pulse" />
            </div>
            <p className="mt-4 text-xs text-white/45">Xlerion OS · Demo de juego</p>
          </div>
        </div>
      );
    }
    if (win?.url) {
      return (
        <div className="h-full bg-white">
          <iframe src={win.url} title={win.title || win.url} className="w-full h-full border-0" />
        </div>
      );
    }
    switch (id) {
      case 'proyectos-folder': {
        const projects = [
          { name: 'BioHostal', desc: W('Proyecto y documentación de BioHostal. (Acceso con contraseña)', 'BioHostal project and documentation. (Password protected)'), href: '/proyectos/biohostels', icon: 'work', locked: true },
          { name: 'Tropical BioHostel', desc: W('Proyecto Tropical BioHostel.', 'Tropical BioHostel project.'), href: 'https://tropicalbiohostel.com', icon: 'work' },
          { name: 'Alma y Semilla', desc: W('Proyecto Alma y Semilla.', 'Alma y Semilla project.'), href: 'https://alma-semilla.xlerionultimate.workers.dev/', icon: 'work' },
          { name: 'El Ropero Mágico', desc: W('Proyecto El Ropero Mágico.', 'El Ropero Mágico project.'), href: 'https://elropero-magico-platform.xlerionultimate.workers.dev/', icon: 'work' },
          { name: 'Xlerion Game Studio', desc: W('División de juegos y experiencias interactivas.', 'Games and interactive experiences division.'), href: '/game-studio', icon: 'game' },
          { name: 'Metal Winds', desc: W('Demo jugable tipo rail shooter retro.', 'Playable retro rail-shooter demo.'), href: '/metal-winds', icon: 'game' },
        ];
        return (
          <div className="p-6 md:p-8 max-w-5xl text-white">
            <div className="flex items-center gap-3 mb-4">
              <button onClick={() => closeApp(id)} className="h-9 px-3 rounded-lg border border-white/10 bg-white/[0.04] text-sm text-white/80 hover:bg-white/[0.08]">{lang==='en'?'← Back':'← Atrás'}</button>
              <div>
                <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase">Xlerion / {W('Proyectos','Projects')}</p>
                <h2 className="text-2xl md:text-3xl font-bold">{W('Carpeta de proyectos','Projects folder')}</h2>
              </div>
            </div>
            <p className="text-white/55 text-sm mb-6">{W('Abre un proyecto para verlo dentro del OS o en su página.', 'Open a project to view it inside the OS or on its page.')}</p>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {projects.map((p) => (
                <button key={p.name} onClick={() => { if (p.href.startsWith('http')) window.open(p.href, '_blank', 'noopener,noreferrer'); else openUrlWindow(p.href, p.name); }} className="text-left rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] p-4 transition-colors group">
                  <div className="flex items-start gap-3">
                    <div className={"w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 " + (p.icon==='game' ? 'bg-[#1a1020]/90 border-[#a855f7]/40 text-[#c084fc]' : 'bg-[#101317]/90 border-[#00e9fa]/20 text-[#00e9fa]')}>
                      <Icon name={p.icon} size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-white/90 group-hover:text-white">{p.name} {p.locked ? <span className="text-[10px] text-amber-300/80 font-mono">🔒</span> : null}</p>
                      <p className="text-xs text-white/45 mt-1 leading-relaxed">{p.desc}</p>
                      <p className="text-[11px] text-[#00e9fa]/70 mt-2 font-mono">{p.href}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      }
      case 'home': return (
        <div className="p-6 md:p-8 max-w-5xl text-white">
          <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase mb-3">Xlerion OS / {W('Acerca de','About')}</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">{W('Configuración del sistema', 'System settings')}</h2>
          <p className="text-white/45 mb-8">{W('Información de Xlerion OS y de la empresa detrás de esta experiencia.', 'Information about Xlerion OS and the company behind this experience.')}</p>

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-[#0d1114] border border-[#00e9fa]/30 flex items-center justify-center shadow-lg">
                  <img src="/LogoX_mark.svg" alt="Xlerion" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">Xlerion OS</p>
                  <p className="text-white/50 text-sm">Web Edition</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                {[
                  [W('Edición','Edition'), 'Xlerion OS Web'],
                  [W('Versión','Version'), '2026.1'],
                  [W('Compilación','Build'), 'Bogotá / Star-Scan'],
                  [W('Tipo de sistema','System type'), W('Sitio web interactivo (SPA)','Interactive website (SPA)')],
                  [W('Experiencia','Experience'), W('Escritorio, ventanas, notificaciones y Star Scan','Desktop, windows, notifications and Star Scan')],
                ].map(([k,v]) => (
                  <div key={k} className="flex items-start justify-between gap-4 py-2 border-b border-white/6 last:border-0">
                    <span className="text-white/45">{k}</span>
                    <span className="text-white/85 text-right">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm font-medium text-white mb-3">{W('Empresa', 'Company')}</p>
                <div className="space-y-2 text-sm">
                  {[
                    [W('Nombre','Name'), 'Xlerion'],
                    [W('Ubicación','Location'), 'Bogotá, Colombia'],
                    [W('Enfoque','Focus'), W('Software web, apps a medida, automatización con IA y visualización 3D','Web software, custom apps, AI automation and 3D visualization')],
                    [W('Contacto','Contact'), 'contacto@xlerion.com.co'],
                    [W('Respuesta','Response'), W('Menos de 24 horas hábiles','Under 24 business hours')],
                  ].map(([k,v]) => (
                    <div key={k} className="flex items-start justify-between gap-4">
                      <span className="text-white/45">{k}</span>
                      <span className="text-white/85 text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm font-medium text-white mb-3">{W('Especificaciones del dispositivo (parodia)', 'Device specs (parody)')}</p>
                <div className="space-y-2 text-sm">
                  {[
                    [W('Procesador','Processor'), W('Motor creativo Xlerion (humano + IA)', 'Xlerion creative engine (human + AI)')],
                    [W('Memoria instalada','Installed RAM'), W('Ideas suficientes para el siguiente sprint', 'Enough ideas for the next sprint')],
                    [W('Almacenamiento','Storage'), W('LocalStorage del navegador (controlado por ti)', 'Browser LocalStorage (controlled by you)')],
                    [W('Gráficos','Graphics'), W('Star Scan / cielo en tiempo real', 'Star Scan / real-time sky')],
                    [W('Soporte','Support'), 'WhatsApp + contacto@xlerion.com.co'],
                  ].map(([k,v]) => (
                    <div key={k} className="flex items-start justify-between gap-4">
                      <span className="text-white/45">{k}</span>
                      <span className="text-white/85 text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={() => openApp('contacto')} className="h-10 px-4 rounded-lg bg-[#00e9fa] text-[#0c0c0e] font-semibold text-sm">{W('Contactar', 'Contact')}</button>
                <button onClick={() => openApp('soluciones')} className="h-10 px-4 rounded-lg border border-white/15 bg-white/[0.04] text-sm text-white/85">{W('Ver servicios', 'See services')}</button>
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
      default: return (<div className="p-8 text-white"><p className="text-[#00e9fa] font-mono text-xs tracking-[0.2em] uppercase mb-3">Xlerion OS</p><h2 className="text-2xl font-bold mb-2">{lang==='en'?'Section not found':'Sección no encontrada'}</h2><p className="text-white/60">{lang==='en'?'This window has no content yet.':'Esta ventana no tiene contenido todavía.'}</p></div>);
    }
  };

  const createDesktopItem = (type) => {
    const id = 'di-' + Date.now() + '-' + Math.random().toString(36).slice(2,7);
    const base = type === 'folder' ? (lang==='en'?'New folder':'Nueva carpeta') : (lang==='en'?'New note.txt':'Nueva nota.txt');
    const name = base;
    const item = { id, type, name, content: type === 'file' ? '' : undefined, x: 20 + (Object.keys(iconPos).length * 10) % 120, y: 120 + (desktopItems.length * 90) % 320, createdAt: new Date().toISOString() };
    setDesktopItems(prev => [...prev, item]);
    setContextMenu(null);
  };

  const renameDesktopItem = (id) => {
    const item = desktopItems.find(i=>i.id===id);
    if (!item) return;
    const name = window.prompt(lang==='en'?'New name':'Nuevo nombre', item.name);
    if (!name) return;
    setDesktopItems(prev => prev.map(i => i.id===id ? { ...i, name: name.slice(0,60) } : i));
    setContextMenu(null);
  };

  const deleteDesktopItem = (id) => {
    setDesktopItems(prev => prev.filter(i => i.id !== id));
    setWindows(prev => prev.filter(w => w.id !== 'file:'+id && w.id !== 'folder:'+id));
    setContextMenu(null);
  };

  const openDesktopItem = (item) => {
    if (!item) return;
    if (item.type === 'file') openApp('file:' + item.id);
    if (item.type === 'folder') openApp('folder:' + item.id);
  };

  const shutdownSystem = async (wipe = false) => {
    if (shuttingDown) return;
    setStartOpen(false);
    setSoundPanelOpen(false);
    setShutdownAsk(false);
    setShuttingDown(true);
    setShutdownLines([]);
    const steps = [
      W('Cerrando sesiones de usuario...', 'Closing user sessions...'),
      W('Guardando configuración local...', 'Saving local configuration...'),
      W('Deteniendo servicios de notificaciones...', 'Stopping notification services...'),
      W('Deteniendo Star Scan y procesos en segundo plano...', 'Stopping Star Scan and background processes...'),
      W('Sincronizando almacenamiento local...', 'Syncing local storage...'),
      ...(wipe ? [W('Limpiando cookies, caché y datos del sitio...', 'Clearing cookies, cache and site data...')] : [W('Conservando datos locales del usuario...', 'Keeping local user data...')]),
      W('Desmontando servicios del sistema...', 'Unmounting system services...'),
      W('Apagando Xlerion OS...', 'Powering off Xlerion OS...')
    ];
    for (const step of steps) {
      setShutdownLines(prev => [...prev, { text: step, ok: false }]);
      await new Promise(r => setTimeout(r, 450 + Math.random()*350));
      setShutdownLines(prev => prev.map((l, i) => i === prev.length - 1 ? { ...l, ok: true } : l));
    }
    try {
      // always end session boot flag so it boots again on power on
      sessionStorage.removeItem('xlerion.booted');
      sessionStorage.removeItem('xlerion.boot.notified');
      if (wipe) {
        sessionStorage.clear();
        localStorage.clear();
      }
    } catch {}
    if (wipe) {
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
    }
    await new Promise(r => setTimeout(r, 700));
    setWindows([]);
    setNotices([]);
    setActiveNotice(null);
    setBooted(false);
    setShuttingDown(false);
    setPoweredOff(true);
  };

  const titleFor = (id) => {
    if (id === 'notification-view') return activeNotice?.title || (lang==='en'?'Notification':'Notificación');
    if (id.startsWith('file:')) { const item = desktopItems.find(i=>'file:'+i.id===id); return item?.name || (lang==='en'?'Note':'Nota'); }
    if (id.startsWith('folder:')) { const item = desktopItems.find(i=>'folder:'+i.id===id); return item?.name || (lang==='en'?'Folder':'Carpeta'); }
    const w = windows.find(x=>x.id===id); if (w?.title) return w.title; return apps.find(a => a.id === id)?.title || id;
  };
  const iconFor = (id) => {
    if (id === 'notification-view') return 'scan';
    if (id.startsWith('file:')) return 'file';
    if (id.startsWith('folder:')) return 'folder';
    const w = windows.find(x=>x.id===id); if (w?.icon) return w.icon; return apps.find(a => a.id === id)?.icon || 'apps';
  };

  return (
    <div className="relative bg-void text-white selection:bg-[#00e9fa] selection:text-black min-h-screen overflow-hidden font-sans">
      <a href="#os-main" className="skip-link">{lang === 'en' ? 'Skip to desktop content' : 'Saltar al contenido del escritorio'}</a>
      {shutdownAsk && !shuttingDown && (
        <div className="fixed inset-0 z-[296] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShutdownAsk(false)}>
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#12161a]/96 shadow-2xl p-5 text-white" onClick={(e)=>e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-400/25 text-red-200 flex items-center justify-center"><Icon name="power" size={18} /></div>
              <div>
                <h3 className="text-lg font-semibold">{W('Apagar Xlerion OS', 'Shut down Xlerion OS')}</h3>
                <p className="text-xs text-white/45">{W('Elige qué hacer con los datos locales.', 'Choose what to do with local data.')}</p>
              </div>
            </div>
            <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 cursor-pointer">
              <input type="checkbox" checked={shutdownWipe} onChange={(e)=>setShutdownWipe(e.target.checked)} className="mt-1 accent-[#00e9fa]" />
              <span className="text-sm text-white/80">
                {W('Borrar cookies, caché y datos del sitio (incluye archivos/carpetas creados en el escritorio).', 'Delete cookies, cache and site data (includes files/folders created on desktop).')}
              </span>
            </label>
            <p className="mt-3 text-xs text-white/40">{W('Si no lo marcas, tus datos locales se conservarán al encender de nuevo.', 'If unchecked, your local data will remain when you power on again.')}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setShutdownAsk(false)} className="h-9 px-3 rounded-lg border border-white/10 bg-white/[0.03] text-sm text-white/75 hover:bg-white/[0.07]">{W('Cancelar','Cancel')}</button>
              <button onClick={() => shutdownSystem(shutdownWipe)} className="h-9 px-3 rounded-lg bg-red-500/20 border border-red-400/25 text-sm text-red-100 hover:bg-red-500/30">{W('Apagar ahora','Shut down now')}</button>
            </div>
          </div>
        </div>
      )}
      {shuttingDown && (
        <div className="fixed inset-0 z-[295] bg-black/95 text-[#d7ffe3] font-mono flex items-center justify-center p-6">
          <div className="w-full max-w-2xl">
            <p className="text-[#7CFFB2] text-sm mb-4">Xlerion OS shutdown sequence</p>
            <div className="space-y-2 text-sm">
              {shutdownLines.map((line, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className={line.ok ? 'text-[#7CFFB2]' : 'text-yellow-300/80'}>{line.ok ? '[ OK ]' : '[ .. ]'}</span>
                  <span className="text-white/80">{line.text}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-white/35 text-xs">{W('No apagues el navegador hasta finalizar.', 'Do not close the browser until finished.')}</p>
          </div>
        </div>
      )}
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

      {/* macOS-like notifications */}
      <div className={(isMobile ? "top-16" : "top-4") + " fixed right-4 z-[260] w-[min(360px,calc(100vw-2rem))] space-y-3 pointer-events-none"}>
        {notices.map((n) => (
          <button
            key={n.id}
            onClick={() => { setActiveNotice(n); setNotices(prev => prev.filter(x => x.id !== n.id)); openApp('notification-view'); }}
            className={"pointer-events-auto w-full text-left rounded-2xl border border-white/15 bg-[#1a1d22]/78 backdrop-blur-2xl shadow-2xl shadow-black/40 px-4 py-3 transition-all duration-300 " + (n.leaving ? 'opacity-0 translate-x-3' : 'opacity-100 translate-x-0')}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 w-9 h-9 rounded-xl bg-gradient-to-br from-[#6ee7ff] to-[#3b82f6] text-[#07131a] flex items-center justify-center shrink-0 shadow">
                <Icon name="scan" size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-white/95 truncate">{n.title}</p>
                  <span className="text-[10px] text-white/35 shrink-0">{lang==='en'?'now':'ahora'}</span>
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-white/72">{n.body}</p>
                <p className="mt-2 text-[10px] text-[#8fefff]/70">Star Scan · Xlerion OS</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div id="os-main" role="main" tabIndex={-1} className={"relative z-10 min-h-screen " + (isMobile ? "pt-14 pb-24 " : "pb-20 ") + (interactiveMode ? "pointer-events-none" : "")}>
        {!isMobile && !interactiveMode && (
          <div className="absolute inset-0 z-[1]" onContextMenu={(e) => { if (e.target.closest('button')) return; e.preventDefault(); setContextMenu({ x: e.clientX, y: e.clientY, itemId: null }); }}>
            {(() => {
              const top = 16;
              const itemH = 96;
              const colW = 96;
              const taskbarReserve = 96; // keep icons above taskbar
              const avail = Math.max(itemH, (typeof window !== 'undefined' ? window.innerHeight : 800) - top - taskbarReserve);
              const perCol = Math.max(1, Math.floor(avail / itemH));
              const defaultPos = (index) => {
                const col = Math.floor(index / perCol);
                const row = index % perCol;
                return { x: 20 + col * colW, y: top + row * itemH };
              };
              const used = [];
              const overlaps = (a,b) => Math.abs(a.x-b.x) < 76 && Math.abs(a.y-b.y) < 76;
              const place = (raw, index) => {
                const maxY = Math.max(top, (typeof window !== 'undefined' ? window.innerHeight : 800) - taskbarReserve - 84);
                let pos = { x: Math.max(8, raw.x || 20), y: Math.min(maxY, Math.max(top, raw.y || top)) };
                let tries = 0;
                while (used.some(u => overlaps(u,pos)) && tries < 400) {
                  pos = defaultPos((index + tries) % Math.max(1, apps.length + 20));
                  tries++;
                  // if default slot also used, advance linearly
                  if (used.some(u => overlaps(u,pos))) {
                    const n = index + tries;
                    pos = defaultPos(n);
                  }
                }
                used.push(pos);
                return pos;
              };
              return apps.map((app, index) => {
              const raw = iconPos[app.id] || defaultPos(index);
              const pos = place(raw, index);
              return (
                <button
                  key={app.id}
                  style={{ left: pos.x, top: pos.y }}
                  onPointerDown={(e) => startIconDrag(e, app.id)}
                  onDoubleClick={() => { if (iconDragRef.current?.moved) return; openApp(app.id); }}
                  onClick={() => { if (iconDragRef.current?.moved) return; openApp(app.id); }}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openApp(app.id); } }}
                  className="absolute w-[84px] rounded-xl px-2 py-3 text-center hover:bg-white/[0.08] border border-transparent hover:border-white/10 transition-colors group cursor-default active:cursor-grabbing select-none focus-visible:ring-2 focus-visible:ring-[#00e9fa]"
                  aria-label={W('Abrir ' + app.title, 'Open ' + app.title)}
                  title={W('Arrastra para mover. Clic o Enter para abrir', 'Drag to move. Click or Enter to open')}
                >
                  <div className={"mx-auto w-11 h-11 rounded-xl border flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform " + ((app.id === 'game-studio' || app.id === 'metal-winds') ? 'bg-[#1a1020]/90 border-[#a855f7]/40 text-[#c084fc]' : 'bg-[#101317]/80 border-white/15 text-[#00e9fa]')}>
                    <Icon name={app.icon} size={20} />
                  </div>
                  <span className="mt-2 block text-[11px] leading-tight text-white/85 drop-shadow">{app.title}</span>
                </button>
              );
            });
            })()}
            {desktopItems.filter(i => !i.parentId).map((item, idx) => {
              const rawPos = { x: item.x ?? (120 + (idx%4)*100), y: item.y ?? (120 + Math.floor(idx/4)*100) };
              const maxY = Math.max(16, (typeof window !== 'undefined' ? window.innerHeight : 800) - 96 - 84);
              const pos = { x: Math.max(8, rawPos.x), y: Math.min(maxY, Math.max(16, rawPos.y)) };
              return (
                <button
                  key={item.id}
                  data-desktop-item={item.id}
                  data-desktop-folder={item.type === 'folder' ? item.id : ''}
                  style={{ left: pos.x, top: pos.y }}
                  onPointerDown={(e) => startItemDrag(e, item.id)}
                  onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); setContextMenu({ x: e.clientX, y: e.clientY, itemId: item.id }); }}
                  onDoubleClick={() => { if (itemDragRef.current?.moved) return; openDesktopItem(item); }}
                  onClick={() => { if (itemDragRef.current?.moved) return; openDesktopItem(item); }}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDesktopItem(item); } }}
                  className="absolute w-[84px] rounded-xl px-2 py-3 text-center hover:bg-white/[0.08] border border-transparent hover:border-white/10 transition-colors group cursor-default active:cursor-grabbing select-none focus-visible:ring-2 focus-visible:ring-[#00e9fa]"
                  aria-label={(item.type==='folder' ? (lang==='en'?'Open folder ':'Abrir carpeta ') : (lang==='en'?'Open file ':'Abrir archivo ')) + item.name}
                  title={item.name}
                >
                  <div className={"mx-auto w-11 h-11 rounded-xl border flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform " + (item.type === 'folder' ? 'bg-[#1a1710]/90 border-[#f6d365]/35 text-[#f6d365]' : 'bg-[#101317]/80 border-white/15 text-[#c7d2fe]')}>
                    <Icon name={item.type === 'folder' ? 'folder' : 'file'} size={20} />
                  </div>
                  <span className="mt-2 block text-[11px] leading-tight text-white/85 drop-shadow break-words">{item.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {isMobile && (
          <div className="absolute inset-x-0 top-14 bottom-20 z-[1] overflow-auto px-4 py-5">
            <div className="mx-auto max-w-md">
              <p className="text-[10px] font-mono tracking-[0.25em] text-[#00e9fa]/70 uppercase mb-3">Xlerion OS / Bogotá, Colombia</p>
              <div className="mb-5 rounded-2xl border border-white/15 bg-[#101317]/82 backdrop-blur-md p-4 shadow-xl">
                <h1 className="text-2xl font-bold text-white mb-2 leading-tight">{W('Software, IA y 3D para que tu empresa crezca.', 'Software, AI and 3D to help your business grow.')}</h1>
                <p className="text-xs text-gray-300 leading-relaxed mb-4">{W('Páginas web, apps y automatizaciones útiles para empresas en Colombia.', 'Websites, apps and useful automations for businesses in Colombia.')}</p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => openApp('contacto')} className="inline-flex h-10 items-center rounded-lg bg-[#00e9fa] px-4 text-sm font-semibold text-[#0c0c0e]">{W('Agendar diagnóstico', 'Book diagnostic')}</button>
                  <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20hablar%20sobre%20un%20proyecto." target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-lg border border-[#25D366]/30 bg-[#25D366]/[0.08] px-4 text-sm font-semibold text-[#86efac]">WhatsApp</a>
                </div>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {apps.map((app) => (
                  <button key={app.id} onClick={() => openApp(app.id)} className="rounded-2xl p-3 text-center bg-white/[0.04] border border-white/10 active:scale-[0.98] transition-transform">
                    <div className={"mx-auto w-12 h-12 rounded-2xl border flex items-center justify-center shadow-lg " + ((app.id === 'game-studio' || app.id === 'metal-winds') ? 'bg-[#1a1020]/90 border-[#a855f7]/40 text-[#c084fc]' : 'bg-[#101317]/90 border-[#00e9fa]/20 text-[#00e9fa]')}>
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
            <div className="pointer-events-auto max-w-2xl w-full rounded-2xl border border-white/15 bg-[#101317]/82 backdrop-blur-md p-7 md:p-8 shadow-2xl">
              <div className="flex items-start justify-between gap-4 mb-4">
                <p className="text-[11px] font-mono tracking-[0.25em] text-[#00e9fa]/80 uppercase">Xlerion OS / Bogotá, Colombia</p>
                <button onClick={() => setShowWelcome(false)} aria-label={W('Cerrar','Close')} className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08] flex items-center justify-center">X</button>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">{W('Software, IA y 3D para que tu empresa crezca con claridad.', 'Software, AI and 3D to help your business grow with clarity.')}</h1>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-6 max-w-xl">{W('En Xlerion construimos páginas web, aplicaciones y automatizaciones útiles para empresas en Colombia. Explora el escritorio para ver soluciones, casos reales y el siguiente paso.', 'At Xlerion we build websites, apps and useful automations for businesses in Colombia. Explore the desktop to see solutions, real cases, and the next step.')}</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => openApp('contacto')} className="inline-flex h-11 items-center rounded-lg bg-[#00e9fa] px-5 text-sm font-semibold text-[#0c0c0e] hover:bg-white transition-colors">{W('Agendar diagnóstico gratis (20 min)', 'Book a free diagnostic (20 min)')}</button>
                <button onClick={() => openApp('casos')} className="inline-flex h-11 items-center rounded-lg border border-white/20 px-5 text-sm font-semibold text-white hover:bg-white/[0.06] transition-colors">{W('Ver casos de éxito', 'See success cases')}</button>
                <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20hablar%20sobre%20un%20proyecto." target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-lg border border-[#25D366]/30 bg-[#25D366]/[0.08] px-5 text-sm font-semibold text-[#86efac] hover:bg-[#25D366]/[0.14] transition-colors">WhatsApp</a>
              </div>
              <p className="mt-5 text-[11px] text-white/35">{W('Tip: también puedes abrir programas desde el Menú Inicio o los íconos del escritorio.', 'Tip: you can also open programs from the Start menu or desktop icons.')}</p>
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
          <div key={w.id} data-os-window={w.id} className={"absolute " + (isMax ? "" : "max-w-[calc(100vw-24px)]")} style={style} onMouseDown={() => bringToFront(w.id)}>
            <div role="dialog" aria-label={titleFor(w.id)} aria-modal="false" tabIndex={-1} className="h-full rounded-2xl border border-white/15 bg-[#0b0d10]/95 backdrop-blur-md shadow-2xl shadow-black/50 overflow-hidden flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-[#00e9fa]">
              <div className={"h-11 px-3 md:px-4 flex items-center gap-3 border-b border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02))] shrink-0 " + (isMax ? "cursor-default" : "cursor-grab active:cursor-grabbing")} onPointerDown={(e) => startDrag(e, w.id)} onDoubleClick={() => toggleMax(w.id)}>
                {osTheme === 'mac' && (
                  <div className="flex items-center gap-1.5 mr-1">
                    <button aria-label="Cerrar" onClick={() => closeApp(w.id)} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/20 hover:brightness-110" />
                    <button aria-label="Minimizar" onClick={() => minimizeApp(w.id)} className="w-3 h-3 rounded-full bg-[#febc2e] border border-black/20 hover:brightness-110" />
                    <button aria-label="Maximizar" onClick={() => toggleMax(w.id)} className="w-3 h-3 rounded-full bg-[#28c840] border border-black/20 hover:brightness-110" />
                  </div>
                )}
                <div className={"flex items-center gap-2 min-w-0 text-sm text-white/85 select-none " + (osTheme === 'mac' ? 'flex-1 justify-center pr-10' : 'flex-1')}>
                  <span className="text-[#00e9fa]"><Icon name={iconFor(w.id)} size={14} /></span>
                  <span className="truncate font-medium">{titleFor(w.id)}</span>
                </div>
                {osTheme !== 'mac' && (
                  <div className="ml-auto flex items-center gap-1">
                    <button aria-label="Minimizar" onClick={() => minimizeApp(w.id)} className="w-9 h-8 rounded-md hover:bg-white/[0.08] text-white/75 flex items-center justify-center">—</button>
                    <button aria-label="Maximizar" onClick={() => toggleMax(w.id)} className="w-9 h-8 rounded-md hover:bg-white/[0.08] text-white/75 flex items-center justify-center">□</button>
                    <button aria-label="Cerrar" onClick={() => closeApp(w.id)} className="w-9 h-8 rounded-md hover:bg-red-500/70 text-white/75 flex items-center justify-center">×</button>
                  </div>
                )}
              </div>
              <div className="flex-1 overflow-auto bg-[#0a0a0b]">
                {renderApp(w.id)}
              </div>
            </div>
          </div>
        ); })}
      </div>

      <div id="site-menu" className={"fixed z-[75] transition-all duration-300 " + (isMobile ? "left-2 right-2 top-[56px] origin-top " : (osTheme === 'mac' ? "left-1/2 w-[min(420px,calc(100vw-24px))] bottom-[96px] origin-bottom " : "left-3 w-[min(420px,calc(100vw-24px))] bottom-[72px] origin-bottom-left ")) + (startOpen ? (osTheme==='mac' && !isMobile ? "-translate-x-1/2 translate-y-0 opacity-100 scale-100" : "translate-y-0 opacity-100 scale-100") : "pointer-events-none " + (isMobile ? "-translate-y-2 opacity-0 scale-[0.98]" : (osTheme==='mac' ? "-translate-x-1/2 translate-y-4 opacity-0 scale-[0.98]" : "translate-y-4 opacity-0 scale-[0.98]")))}>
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
              <button onClick={() => { setStartOpen(false); setShutdownAsk(true); }} className="inline-flex h-9 items-center gap-2 rounded-lg border border-red-400/25 bg-red-500/10 px-3 text-xs font-semibold text-red-200 hover:bg-red-500/20 transition-colors">
                <Icon name="power" size={14} />
                <span>{W('Apagar', 'Shut down')}</span>
              </button>
            </div>
            <button onClick={() => openApp('contacto')} className="inline-flex h-9 items-center justify-center rounded-lg bg-[#00e9fa] px-4 text-xs font-semibold text-[#0c0c0e] hover:bg-white transition-colors">{W('Agendar diagnóstico', 'Book a diagnostic')}</button>
          </div>
        </div>
      </div>
      {startOpen && <button aria-label={W('Cerrar menú','Close menu')} className="fixed inset-0 z-[70]" onClick={() => setStartOpen(false)} />}
      {soundPanelOpen && <button aria-label={W('Cerrar sonido','Close sound')} className="fixed inset-0 z-[75]" onClick={() => setSoundPanelOpen(false)} />}
      {noticeCenterOpen && <button aria-label={W('Cerrar notificaciones','Close notifications')} className="fixed inset-0 z-[75]" onClick={() => setNoticeCenterOpen(false)} />}
      {contextMenu && !isMobile && (
        <div className="fixed z-[120] min-w-[220px] rounded-xl border border-white/15 bg-[#12161a]/96 backdrop-blur-xl shadow-2xl p-1" style={{ left: Math.min(contextMenu.x, (typeof window!=='undefined'?window.innerWidth:1000)-240), top: Math.min(contextMenu.y, (typeof window!=='undefined'?window.innerHeight:800)-260) }} onClick={(e)=>e.stopPropagation()}>
          {!contextMenu.itemId ? (
            <>
              <button onClick={() => createDesktopItem('folder')} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/[0.07] hover:text-[#00e9fa]"><Icon name="folder" size={15} /><span>{lang==='en'?'New folder':'Nueva carpeta'}</span></button>
              <button onClick={() => createDesktopItem('file')} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/[0.07] hover:text-[#00e9fa]"><Icon name="file" size={15} /><span>{lang==='en'?'New text file':'Nuevo archivo de texto'}</span></button>
            </>
          ) : (
            <>
              <button onClick={() => { const item = desktopItems.find(i=>i.id===contextMenu.itemId); if(item) openDesktopItem(item); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/[0.07] hover:text-[#00e9fa]"><span>{lang==='en'?'Open':'Abrir'}</span></button>
              <button onClick={() => renameDesktopItem(contextMenu.itemId)} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/[0.07] hover:text-[#00e9fa]"><span>{lang==='en'?'Rename':'Renombrar'}</span></button>
              <button onClick={() => deleteDesktopItem(contextMenu.itemId)} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-300 hover:bg-red-500/10"><span>{lang==='en'?'Delete':'Eliminar'}</span></button>
            </>
          )}
        </div>
      )}

      {isMobile && noticeCenterOpen && (
        <div className="fixed top-14 right-3 z-[85] w-[min(340px,calc(100vw-1.5rem))] max-h-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#12161a] shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <span className="text-sm font-medium text-white/90">{lang==='en'?'Notification center':'Centro de notificaciones'}</span>
            {noticeHistory.length > 0 && <button onClick={() => setNoticeHistory([])} className="text-[11px] text-white/45 hover:text-red-300">{lang==='en'?'Clear all':'Borrar todo'}</button>}
          </div>
          <div className="max-h-[360px] overflow-auto p-2 space-y-2">
            {noticeHistory.length === 0 ? (
              <div className="px-3 py-8 text-center text-sm text-white/35">{lang==='en'?'No notifications':'No hay notificaciones'}</div>
            ) : noticeHistory.map((n) => (
              <div key={n.id} className="rounded-xl border border-white/10 bg-[#1a1f24] p-3">
                <button onClick={() => { setActiveNotice(n); setNoticeCenterOpen(false); openApp('notification-view'); }} className="w-full text-left">
                  <p className="text-[12px] font-semibold text-white/90">{n.title}</p>
                  <p className="mt-1 text-[11px] text-white/55 line-clamp-2">{n.body}</p>
                </button>
                <div className="mt-2 flex justify-end">
                  <button onClick={() => setNoticeHistory(prev => prev.filter(x => x.id !== n.id))} className="text-[10px] text-white/35 hover:text-red-300">{lang==='en'?'Delete':'Borrar'}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {tour && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-[92px] md:bottom-[96px] z-[90] w-[min(760px,calc(100vw-24px))] pointer-events-auto" data-tour-ui="1">
          <div className="rounded-2xl border border-[#00e9fa]/45 bg-[#0b1014] shadow-2xl shadow-black/80 p-4 md:p-5 ring-1 ring-black/60">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#7ff6ff]">Xlerion Tour · {tour.index}/{tour.total}{tour.paused ? (lang==='en' ? ' · paused' : ' · en pausa') : ''}</p>
                <h3 className="mt-1 text-base md:text-lg font-semibold text-white">{tour.title}</h3>
                <p className="mt-2 text-sm text-gray-100 leading-relaxed">{tour.text}</p>
              </div>
              <button onClick={stopTour} className="shrink-0 h-8 px-3 rounded-lg border border-white/10 bg-white/[0.04] text-xs text-white/70 hover:text-white">{lang==='en'?'Close':'Cerrar'}</button>
            </div>
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <button onClick={() => { pauseTourAuto(); showTourStep(Math.max(0, tourIndexRef.current - 1), false); }} disabled={tour.index <= 1} className="h-9 px-3 rounded-lg border border-white/15 bg-white/[0.04] text-xs text-white/80 disabled:opacity-40">{lang==='en'?'Back':'Atrás'}</button>
              <button onClick={() => { pauseTourAuto(); showTourStep(Math.min((tourStepsRef.current.length-1), tourIndexRef.current + 1), false); }} disabled={tour.index >= tour.total} className="h-9 px-3 rounded-lg border border-white/15 bg-white/[0.04] text-xs text-white/80 disabled:opacity-40">{lang==='en'?'Next':'Siguiente'}</button>
              <button onClick={() => { if (tour.paused) showTourStep(tourIndexRef.current, true); else pauseTourAuto(); }} className="h-9 px-3 rounded-lg border border-[#00e9fa]/25 bg-[#00e9fa]/[0.08] text-xs text-[#9ef7ff]">{tour.paused ? (lang==='en'?'Resume auto':'Reanudar auto') : (lang==='en'?'Pause auto':'Pausar auto')}</button>
              <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden min-w-[120px]"><div className="h-full bg-[#00e9fa]" style={{width: ((tour.index/tour.total)*100)+'%'}} /></div>
              <button onClick={() => { stopTour(); openApp('contacto'); }} className="h-9 px-3 rounded-lg bg-[#00e9fa] text-[#0c0c0e] text-xs font-semibold">{lang==='en'?'Book diagnostic':'Agendar diagnóstico'}</button>
            </div>
          </div>
        </div>
      )}
      {isMobile && soundPanelOpen && (
        <div className="fixed top-14 right-3 z-[85] w-72 rounded-2xl border border-white/15 bg-[#12161a]/96 backdrop-blur-xl shadow-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-white/90">{lang==='en'?'System sound':'Sonido del sistema'}</span>
            <button onClick={() => { const next = !soundOn; setSoundOn(next); if (next) playOsSound('notify'); }} className={"text-[11px] px-2 py-1 rounded-md border " + (soundOn ? 'border-[#00e9fa]/30 text-[#00e9fa] bg-[#00e9fa]/10' : 'border-white/15 text-white/50 bg-white/[0.03]')}>
              {soundOn ? 'On' : 'Off'}
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setSoundOn(v=>!v)} className="text-white/70 hover:text-[#00e9fa]"><Icon name={soundOn && soundVol > 0 ? 'volume' : 'mute'} size={16} /></button>
            <input type="range" min="0" max="100" value={Math.round(soundVol * 100)} onChange={(e)=>{ const v = Number(e.target.value)/100; setSoundVol(v); if (v>0 && !soundOn) setSoundOn(true); }} className="w-full accent-[#00e9fa]" />
            <span className="text-xs text-white/55 w-9 text-right">{Math.round(soundVol*100)}%</span>
          </div>
          <p className="mt-3 text-[11px] text-white/35">{lang==='en'?'Controls notification and OS sounds.':'Controla notificaciones y sonidos del OS.'}</p>
        </div>
      )}
      {isMobile && (
        <header className="fixed inset-x-0 top-0 z-[80]">
          <div className={(osTheme==='mac'
            ? "h-14 bg-white/[0.08] backdrop-blur-2xl border-b border-white/10 flex items-center gap-2 px-4 shadow-lg"
            : osTheme==='linux'
            ? "h-14 bg-[#121a14]/96 backdrop-blur-xl border-b border-[#7CFF6B]/15 flex items-center gap-2 px-3 shadow-lg"
            : "h-12 bg-[#1b1f23]/96 backdrop-blur-xl border-b border-white/10 flex items-center gap-2 px-3 shadow-lg")}>
            <button onClick={() => setStartOpen(o => !o)} aria-expanded={startOpen} aria-controls="site-menu" className={(osTheme==='mac'
              ? "flex h-9 items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors " + (startOpen ? 'bg-white/15 text-white' : 'text-white/90 hover:bg-white/[0.08]')
              : osTheme==='linux'
              ? "flex h-9 items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors " + (startOpen ? 'bg-[#7CFF6B]/15 text-[#A7FF9A]' : 'text-white hover:bg-white/[0.07]')
              : "flex h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold transition-colors " + (startOpen ? 'bg-[#00e9fa]/15 text-[#00e9fa]' : 'text-white hover:bg-white/[0.07]'))}>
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
            <button onClick={() => { setNoticeCenterOpen(o=>!o); setSoundPanelOpen(false); }} className="h-9 w-9 rounded-lg border border-white/10 bg-white/[0.03] text-white/75 flex items-center justify-center relative" title={lang==='en'?'Notifications':'Notificaciones'}>
              <Icon name="bell" size={16} />
              {noticeHistory.length > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#00e9fa]" />}
            </button>
            <button onClick={() => { setSoundPanelOpen(o => !o); setNoticeCenterOpen(false); }} className="h-9 w-9 rounded-lg border border-white/10 bg-white/[0.03] text-white/75 flex items-center justify-center" title={soundOn ? (lang==='en'?'Sound':'Sonido') : (lang==='en'?'Muted':'Silencio')}>
              <Icon name={soundOn && soundVol > 0 ? 'volume' : 'mute'} size={16} />
            </button>
            <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="h-9 px-2 rounded-lg border border-white/10 bg-white/[0.03] text-[10px] font-mono text-[#00e9fa] flex items-center justify-center" title={lang==='es'?'Cambiar a English':'Switch to Español'}>
              {lang.toUpperCase()}
            </button>
            <div className="flex items-center gap-1 text-[10px] text-white/45 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]" />
              <span>{clock}</span>
            </div>
          </div>
        </header>
      )}

      {isMobile && (
        <div className={(osTheme==='mac' ? "fixed inset-x-0 bottom-2 z-[80] px-4" : "fixed inset-x-0 bottom-0 z-[80] px-2 pb-2")}>
          <div className={(osTheme==='mac'
            ? "h-[74px] rounded-[28px] border border-white/20 bg-white/[0.12] backdrop-blur-2xl shadow-2xl flex items-center justify-around px-3 gap-1"
            : osTheme==='linux'
            ? "h-[72px] rounded-[26px] border border-[#7CFF6B]/15 bg-[#111915]/96 backdrop-blur-xl shadow-2xl flex items-center justify-around px-3 gap-1"
            : "h-16 rounded-2xl border border-white/15 bg-[#101317]/94 backdrop-blur-xl shadow-2xl flex items-center justify-around px-2 gap-1")}>
            {apps.slice(0,5).map((app) => {
              const isOpen = windows.some(w => w.id === app.id);
              const isActive = activeId === app.id && !windows.find(w=>w.id===app.id)?.minimized;
              return (
                <button key={app.id} onClick={() => onTaskbarAppClick(app.id)} className={"flex flex-col items-center justify-center gap-1 w-14 h-12 rounded-2xl transition-colors " + (isActive ? (osTheme==='linux' ? 'bg-[#7CFF6B]/12 text-[#A7FF9A]' : osTheme==='mac' ? 'bg-white/15 text-white' : 'bg-[#00e9fa]/12 text-[#00e9fa]') : 'text-white/65 hover:text-white')}>
                  <Icon name={app.icon} size={18} />
                  <span className="text-[9px] leading-none truncate max-w-full">{app.title.slice(0,8)}</span>
                  {isOpen && <span className="w-1 h-1 rounded-full bg-[#00e9fa] -mt-0.5" />}
                </button>
              );
            })}
            <button onClick={() => openApp('contacto')} className={"flex flex-col items-center justify-center gap-1 w-14 h-12 rounded-2xl transition-colors " + (activeId==='contacto' ? (osTheme==='linux' ? 'bg-[#7CFF6B]/12 text-[#A7FF9A]' : osTheme==='mac' ? 'bg-white/15 text-white' : 'bg-[#00e9fa]/12 text-[#00e9fa]') : 'text-white/65 hover:text-white')}>
              <Icon name="mail" size={18} />
              <span className="text-[9px] leading-none">Contacto</span>
            </button>
          </div>
        </div>
      )}

      {!isMobile && (
        <header className={osTheme === 'mac' ? "fixed inset-x-0 bottom-3 z-[80] flex justify-center" : "fixed inset-x-0 bottom-0 z-[80]"}>
          <div className={osTheme === 'mac' ? "px-2" : "mx-auto max-w-[100rem] px-2 pb-2"}>
            <div className={osTheme === 'mac'
              ? "h-16 rounded-[22px] border border-white/20 bg-white/[0.10] backdrop-blur-2xl shadow-2xl shadow-black/40 flex items-center gap-2 px-3"
              : osTheme === 'linux'
              ? "h-14 rounded-xl border border-[#7CFF6B]/20 bg-[#141a16]/95 backdrop-blur-xl shadow-2xl shadow-black/40 flex items-center gap-2 px-2"
              : "h-14 rounded-2xl border border-white/15 bg-[#101317]/92 backdrop-blur-xl shadow-2xl shadow-black/40 flex items-center gap-2 px-2"}>
              <button onClick={() => setStartOpen(o => !o)} aria-expanded={startOpen} aria-controls="site-menu" className={"flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors shrink-0 " + (startOpen ? (osTheme==='linux' ? 'bg-[#7CFF6B]/12 text-[#A7FF9A]' : 'bg-[#00e9fa]/15 text-[#00e9fa]') : 'text-white hover:bg-white/[0.07]')}>
                <span className="w-7 h-7 rounded-lg bg-[#0d1114] border border-[#00e9fa]/40 flex items-center justify-center overflow-hidden"><img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="w-5 h-5 object-contain" /></span>
                <span className="hidden sm:inline">Xlerion</span>
              </button>
              <div className="w-px h-7 bg-white/10 mx-1 hidden md:block" />
              <nav className="hidden md:flex items-center gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-visible py-1" aria-label="Programas abiertos">
                {windows.map(w => {
                  const isActive = activeId === w.id && !w.minimized;
                  return (
                    <button key={w.id} onClick={() => onTaskbarAppClick(w.id)} aria-label={titleFor(w.id)} title={titleFor(w.id)} className={"group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all border " + (isActive ? 'bg-white/[0.08] border-white/15 text-white shadow-[inset_0_-2px_0_#00e9fa]' : w.minimized ? 'border-transparent text-white/55 hover:bg-white/[0.06] hover:text-white' : 'border-transparent text-white/75 hover:bg-white/[0.06] hover:text-white')}>
                      <span className={(isActive ? 'text-[#00e9fa]' : 'text-[#00e9fa] opacity-80')}><Icon name={iconFor(w.id)} /></span>
                    </button>
                  );
                })}
                {windows.length === 0 && <span className="text-xs text-white/35 px-2">{W('Sin programas abiertos', 'No open programs')}</span>}
              </nav>
              <div className="ml-auto flex items-center gap-2">
                <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20hablar%20sobre%20un%20proyecto." target="_blank" rel="noopener noreferrer" className="hidden lg:flex h-10 items-center gap-2 rounded-xl px-3 text-sm text-[#86efac] hover:bg-[#25D366]/[0.08] border border-[#25D366]/20 bg-[#25D366]/[0.05]" title="WhatsApp">
                  <span className="text-[12px] font-semibold">WhatsApp</span>
                </a>
                <button onClick={() => openApp('contacto')} className="hidden md:flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold bg-[#00e9fa] text-[#0c0c0e] hover:bg-white transition-colors" title={W('Agendar diagnóstico gratis', 'Book free diagnostic')}>
                  <span>{W('Agendar diagnóstico', 'Book diagnostic')}</span>
                </button>
                <button onClick={() => { if (window.XlerionChat?.toggle) window.XlerionChat.toggle(); }} className="flex h-10 items-center gap-2 rounded-xl px-3 text-sm text-white/85 hover:bg-white/[0.07] border border-white/10 bg-white/[0.03]" title={W('Abrir chat', 'Open chat')}>
                  <span className="text-[#00e9fa]"><Icon name="chat" /></span>
                  <span className="hidden sm:inline">{W('Chat', 'Chat')}</span>
                </button>
                <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.03] px-1 py-1">
                  <button onClick={() => setLang('es')} className={"text-[10px] tracking-[0.1em] px-2 py-1 rounded-md transition-all duration-200 font-mono " + (lang === 'es' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>ES</button>
                  <button onClick={() => setLang('en')} className={"text-[10px] tracking-[0.1em] px-2 py-1 rounded-md transition-all duration-200 font-mono " + (lang === 'en' ? 'text-[#00e9fa] bg-[#00e9fa]/10' : 'text-white/45 hover:text-[#00e9fa]')}>EN</button>
                </div>
                <div className="relative">
                  <button onClick={() => { setNoticeCenterOpen(o=>!o); setSoundPanelOpen(false); }} className={"relative flex h-10 w-10 items-center justify-center rounded-xl border transition-colors " + (noticeCenterOpen ? 'bg-[#00e9fa]/12 border-[#00e9fa]/30 text-[#00e9fa]' : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.07] hover:text-white')} title={lang==='en'?'Notifications':'Notificaciones'}>
                    <Icon name="bell" size={16} />
                    {noticeHistory.length > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#00e9fa]" />}
                  </button>
                  {noticeCenterOpen && (
                    <div className="absolute bottom-12 right-0 w-[340px] max-h-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#12161a] shadow-2xl z-20">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                        <span className="text-sm font-medium text-white/90">{lang==='en'?'Notification center':'Centro de notificaciones'}</span>
                        {noticeHistory.length > 0 && <button onClick={() => setNoticeHistory([])} className="text-[11px] text-white/45 hover:text-red-300">{lang==='en'?'Clear all':'Borrar todo'}</button>}
                      </div>
                      <div className="max-h-[360px] overflow-auto p-2 space-y-2">
                        {noticeHistory.length === 0 ? (
                          <div className="px-3 py-8 text-center text-sm text-white/35">{lang==='en'?'No notifications':'No hay notificaciones'}</div>
                        ) : noticeHistory.map((n) => (
                          <div key={n.id} className="rounded-xl border border-white/10 bg-[#1a1f24] p-3">
                            <button onClick={() => { setActiveNotice(n); setNoticeCenterOpen(false); openApp('notification-view'); }} className="w-full text-left">
                              <p className="text-[12px] font-semibold text-white/90">{n.title}</p>
                              <p className="mt-1 text-[11px] text-white/55 line-clamp-2">{n.body}</p>
                            </button>
                            <div className="mt-2 flex justify-end">
                              <button onClick={() => setNoticeHistory(prev => prev.filter(x => x.id !== n.id))} className="text-[10px] text-white/35 hover:text-red-300">{lang==='en'?'Delete':'Borrar'}</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="relative">
                  <button onClick={() => { setSoundPanelOpen(o => !o); setNoticeCenterOpen(false); }} className={"flex h-10 w-10 items-center justify-center rounded-xl border transition-colors " + (soundPanelOpen ? 'bg-[#00e9fa]/12 border-[#00e9fa]/30 text-[#00e9fa]' : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.07] hover:text-white')} title={soundOn ? (lang==='en'?'Sound on':'Sonido activado') : (lang==='en'?'Muted':'Silenciado')}>
                    <Icon name={soundOn && soundVol > 0 ? 'volume' : 'mute'} size={16} />
                  </button>
                  {soundPanelOpen && (
                    <div className="absolute bottom-12 right-0 w-64 rounded-2xl border border-white/15 bg-[#12161a]/96 backdrop-blur-xl shadow-2xl p-4 z-20">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-white/90">{lang==='en'?'System sound':'Sonido del sistema'}</span>
                        <button onClick={() => { const next = !soundOn; setSoundOn(next); if (next) playOsSound('notify'); }} className={"text-[11px] px-2 py-1 rounded-md border " + (soundOn ? 'border-[#00e9fa]/30 text-[#00e9fa] bg-[#00e9fa]/10' : 'border-white/15 text-white/50 bg-white/[0.03]')}>
                          {soundOn ? (lang==='en'?'On':'On') : (lang==='en'?'Off':'Off')}
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setSoundOn(v=>!v)} className="text-white/70 hover:text-[#00e9fa]"><Icon name={soundOn && soundVol > 0 ? 'volume' : 'mute'} size={16} /></button>
                        <input type="range" min="0" max="100" value={Math.round(soundVol * 100)} onChange={(e)=>{ const v = Number(e.target.value)/100; setSoundVol(v); if (v>0 && !soundOn) setSoundOn(true); }} className="w-full accent-[#00e9fa]" />
                        <span className="text-xs text-white/55 w-9 text-right">{Math.round(soundVol*100)}%</span>
                      </div>
                      <p className="mt-3 text-[11px] text-white/35">{lang==='en'?'Controls notification and OS sounds.':'Controla notificaciones y sonidos del OS.'}</p>
                    </div>
                  )}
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

      {gameLaunch && (
        <div className="fixed inset-0 z-[120] bg-[#050608]/96 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl space-y-4">
            <div className="rounded-xl border border-[#7c3aed]/40 bg-[#0b0d10] shadow-2xl overflow-hidden">
              <div className="h-10 px-4 flex items-center justify-between border-b border-white/10 bg-[#12151a]">
                <div className="flex items-center gap-2 text-sm text-white/80"><span className="w-3 h-3 rounded-full bg-[#ff5f57]" /><span className="w-3 h-3 rounded-full bg-[#febc2e]" /><span className="w-3 h-3 rounded-full bg-[#28c840]" /><span className="ml-3 font-mono text-xs text-white/50">XlerionOS Launcher</span></div>
                <span className="text-[11px] font-mono text-[#c084fc]">GAME STUDIO</span>
              </div>
              <div className="p-5">
                <p className="text-[#c084fc] font-mono text-sm mb-3">Iniciando Xlerion Game Studio...</p>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#7c3aed] via-[#00e9fa] to-[#7c3aed] transition-all duration-300" style={{ width: (gameLaunch.progress || 0) + '%' }} />
                </div>
                <p className="mt-2 text-[11px] font-mono text-white/35">{gameLaunch.progress || 0}%</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0a0c0f] shadow-2xl overflow-hidden">
              <div className="h-9 px-4 flex items-center gap-2 border-b border-white/10 bg-[#111418]">
                <span className="font-mono text-[11px] text-white/45">C:\XlerionOS\System32\cmd.exe</span>
              </div>
              <div className="p-4 font-mono text-[12px] leading-6 min-h-[180px]">
                {(gameLaunch.lines || []).map((line, i) => (
                  <div key={i} className={line.c || 'text-white/75'}>{line.t}</div>
                ))}
                {!gameLaunch.done && <div className="text-[#00e9fa] animate-pulse">_</div>}
                {gameLaunch.done && <div className="mt-3 text-[#c084fc]">Lanzando experiencia...</div>}
              </div>
            </div>
          </div>
        </div>
      )}

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}


