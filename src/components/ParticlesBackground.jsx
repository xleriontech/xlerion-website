import React, { useEffect, useRef, useState } from 'react';

const STARS = [
  ['Sirius',6.7525,-16.7161,-1.46],['Canopus',6.3992,-52.6957,-0.74],['Alpha Centauri',14.66,-60.835,-0.27],
  ['Arcturus',14.261,-19.182,0.05],['Vega',18.6156,38.7837,0.03],['Capella',5.2782,45.998,0.08],
  ['Rigel',5.2423,-8.2016,0.13],['Procyon',7.655,-5.225,0.34],['Betelgeuse',5.9195,7.407,0.42],
  ['Achernar',1.6286,-57.2368,0.46],['Hadar',14.0637,-60.373,0.61],['Altair',19.8464,8.8683,0.77],
  ['Acrux',12.4433,-63.0991,0.77],['Aldebaran',4.5987,16.5093,0.85],['Antares',16.4901,-26.432,0.96],
  ['Spica',13.4199,-11.1614,1.04],['Pollux',7.7553,28.0262,1.14],['Fomalhaut',22.9608,-29.6222,1.16],
  ['Deneb',20.6905,45.2803,1.25],['Mimosa',12.7953,-59.6888,1.25],['Regulus',10.1395,11.9672,1.35],
  ['Adhara',6.9771,-28.9721,1.5],['Castor',7.5767,31.8883,1.58],['Gacrux',12.5194,-57.1132,1.63],
  ['Shaula',17.5601,-37.1038,1.62],['Bellatrix',5.4189,6.3497,1.64],['Elnath',5.4382,28.6079,1.65],
  ['Miaplacidus',9.22,-69.7172,1.67],['Alnilam',5.6036,-1.2019,1.69],['Alnair',22.1372,-46.961,1.74],
  ['Alnitak',5.6793,-1.9426,1.77],['Alioth',12.9005,55.9598,1.77],['Dubhe',11.0621,61.751,1.79],
  ['Mirfak',3.4054,49.8612,1.79],['Wezen',7.1399,-26.3932,1.83],['Sargas',17.6219,-42.9978,1.86],
  ['Kaus Australis',18.4029,-34.3846,1.85],['Avior',8.3752,-59.5095,1.86],['Alkaid',13.7924,49.3133,1.86],
  ['Menkalinan',5.9921,44.9474,1.9],['Atria',16.8111,-69.0277,1.92],['Alhena',6.6285,16.3993,1.93],
  ['Peacock',20.4275,-56.7351,1.94],['Alsephina',8.7451,-54.7088,1.96],['Mirzam',6.3783,-17.9559,1.98],
  ['Alphard',9.4598,-8.6586,1.98],['Polaris',2.5303,89.2641,1.98],['Hamal',2.1196,23.4624,2.0],
  ['Diphda',0.7265,-17.9866,2.04],['Mizar',13.3987,54.9254,2.04],['Nunki',18.9211,-26.2967,2.05],
  ['Menkent',14.1114,-36.37,2.06],['Mirach',1.1622,35.6206,2.07],['Alpheratz',0.1398,29.0904,2.07],
  ['Rasalhague',17.5822,12.56,2.08],['Kochab',14.8451,74.1555,2.08],['Saiph',5.7959,-9.6696,2.09],
  ['Denebola',11.8177,14.572,2.14],['Algol',3.1361,40.9556,2.12],['Tiaki',22.7111,-46.8846,2.39],
  ['Muhlifain',12.6918,-48.9599,2.17],['Aspidiske',9.2848,-59.2752,2.21],['Suhail',9.1333,-43.4326,2.21],
  ['Alphecca',15.5781,26.715,2.22],['Mintaka',5.5334,-0.2991,2.23],['Sadr',20.3705,40.2567,2.23],
  ['Eltanin',17.9434,51.4889,2.24],['Schedar',0.6751,56.5373,2.24],['Naos',8.0597,-40.0031,2.25],
  ['Almach',2.065,42.3297,2.26],['Caph',0.1529,59.1498,2.28],['Izar',14.7498,27.0742,2.29],
  ['Dschubba',16.0056,-22.6217,2.29],['Larawag',17.7081,-39.03,2.29],['Merak',11.0307,56.3824,2.34],
  ['Ankaa',0.4381,-42.306,2.39],['Enif',21.7364,9.875,2.4],['Scheat',23.0629,28.0828,2.42],
  ['Sabik',17.1729,-15.7249,2.43],['Phecda',11.8972,53.6948,2.44],['Aludra',7.4016,-29.3031,2.45],
  ['Markeb',9.3686,-55.0107,2.47],['Navi',0.9451,60.7167,2.47],['Markab',23.0793,15.2053,2.49],
  ['Aljanah',20.7702,33.9703,2.48],['Acrab',16.0906,-19.8055,2.56],['Zosma',11.2351,20.5237,2.56]
];

const LINES = [
  ['Betelgeuse','Bellatrix'],['Bellatrix','Mintaka'],['Mintaka','Alnilam'],['Alnilam','Alnitak'],
  ['Alnitak','Saiph'],['Saiph','Rigel'],['Rigel','Mintaka'],['Betelgeuse','Alnitak'],
  ['Dubhe','Merak'],['Merak','Phecda'],['Phecda','Alioth'],['Alioth','Mizar'],['Mizar','Alkaid'],['Dubhe','Alioth'],
  ['Acrux','Mimosa'],['Mimosa','Gacrux'],
  ['Antares','Dschubba'],['Antares','Sargas'],['Sargas','Shaula'],
  ['Vega','Sadr'],['Sadr','Deneb'],['Sadr','Aljanah'],
  ['Schedar','Caph'],['Caph','Navi'],
  ['Alpha Centauri','Hadar'],['Hadar','Menkent'],
  ['Alpheratz','Scheat'],['Scheat','Markab'],['Markab','Alpheratz']
];

// Simple glyph templates on a 3x3 grid (1 = filled). Used for rough pattern matching.
const GLYPH_TEMPLATES = {
  A: [0,1,0,1,0,1,1,1,1,1,0,1,1,0,1],
  E: [1,1,1,1,0,0,1,1,0,1,0,0,1,1,1],
  H: [1,0,1,1,0,1,1,1,1,1,0,1,1,0,1],
  I: [1,1,1,0,1,0,0,1,0,0,1,0,1,1,1],
  L: [1,0,0,1,0,0,1,0,0,1,0,0,1,1,1],
  M: [1,0,1,1,1,1,1,0,1,1,0,1,1,0,1],
  N: [1,0,1,1,1,1,1,1,1,1,0,1,1,0,1],
  O: [0,1,0,1,0,1,1,0,1,1,0,1,0,1,0],
  T: [1,1,1,0,1,0,0,1,0,0,1,0,0,1,0],
  V: [1,0,1,1,0,1,1,0,1,0,1,0,0,1,0],
  X: [1,0,1,0,1,0,0,1,0,0,1,0,1,0,1],
  Y: [1,0,1,0,1,0,0,1,0,0,1,0,0,1,0],
  '0': [0,1,0,1,0,1,1,0,1,1,0,1,0,1,0],
  '1': [0,1,0,1,1,0,0,1,0,0,1,0,1,1,1],
  '2': [1,1,0,0,0,1,0,1,0,1,0,0,1,1,1],
  '3': [1,1,0,0,0,1,0,1,0,0,0,1,1,1,0],
  '4': [1,0,1,1,0,1,1,1,1,0,0,1,0,0,1],
  '7': [1,1,1,0,0,1,0,1,0,0,1,0,0,1,0],
  '+': [0,0,0,0,1,0,1,1,1,0,1,0,0,0,0],
  '-': [0,0,0,0,0,0,1,1,1,0,0,0,0,0,0],
  '=': [0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
  '?': [1,1,0,0,0,1,0,1,0,0,0,0,0,1,0],
  '/': [0,0,1,0,0,1,0,1,0,1,0,0,1,0,0],
  // PCB / electronics assembly symbols (visual similarity heuristic)
  RES: [1,0,0,1,1,0,0,1,1,0,1,0,0,0,1],      // resistor-like zigzag
  CAP: [0,1,0,0,1,0,1,1,1,0,1,0,0,1,0],      // capacitor plates
  DIO: [1,0,0,1,1,0,1,0,1,1,1,0,1,0,0],      // diode/arrow
  GND: [1,1,1,0,1,0,0,1,0,0,1,0,0,0,0],      // ground
  COIL:[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],      // inductor/coil
  IC:  [1,1,1,1,0,1,1,0,1,1,0,1,1,1,1],      // chip/IC
  TRACE:[0,1,0,0,1,0,1,1,1,0,1,0,0,1,0],     // trace junction
  ANT: [0,1,0,0,1,0,0,1,0,1,1,1,0,1,0],      // antenna
};

function toRad(d){return d*Math.PI/180;}
function norm(h){h=h%24; return h<0?h+24:h;}

function lstHours(date, lonDeg){
  const jd = date.getTime()/86400000 + 2440587.5;
  const d = jd - 2451545.0;
  let gmst = 18.697374558 + 24.06570982441908 * d;
  gmst = norm(gmst);
  return norm(gmst + lonDeg/15);
}

function project(raHours, decDeg, date, lat, lon, width, height){
  const lst = lstHours(date, lon);
  let ha = (lst - raHours) * 15;
  const haR = toRad(ha), decR = toRad(decDeg), latR = toRad(lat);
  const sinAlt = Math.sin(decR)*Math.sin(latR) + Math.cos(decR)*Math.cos(latR)*Math.cos(haR);
  const alt = Math.asin(sinAlt);
  if (alt < -0.25) return null;
  const cosAlt = Math.cos(alt);
  const sinAz = -Math.sin(haR)*Math.cos(decR) / (cosAlt || 1);
  const cosAz = (Math.sin(decR) - Math.sin(latR)*sinAlt) / (Math.cos(latR)*(cosAlt || 1));
  const az = Math.atan2(sinAz, cosAz);
  const r = (Math.PI/2 - alt) / (Math.PI/2);
  const R = Math.min(width, height) * 0.52;
  const x = width/2 + R * r * Math.sin(az);
  const y = height*0.52 - R * r * Math.cos(az);
  return {x,y,alt};
}

function normalizePoints(points) {
  if (points.length < 3) return null;
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
  for (const p of points){ if(p.x<minX)minX=p.x; if(p.y<minY)minY=p.y; if(p.x>maxX)maxX=p.x; if(p.y>maxY)maxY=p.y; }
  const w = Math.max(1, maxX-minX), h = Math.max(1, maxY-minY);
  return points.map(p => ({ x:(p.x-minX)/w, y:(p.y-minY)/h }));
}

function pointsToGrid(points, cols=3, rows=5) {
  const normPts = normalizePoints(points);
  if (!normPts) return null;
  const grid = Array(cols*rows).fill(0);
  for (const p of normPts) {
    const cx = Math.min(cols-1, Math.max(0, Math.round(p.x*(cols-1))));
    const cy = Math.min(rows-1, Math.max(0, Math.round(p.y*(rows-1))));
    grid[cy*cols + cx] = 1;
  }
  return grid;
}

function scoreGrid(grid, template) {
  let match = 0, total = 0;
  for (let i=0;i<template.length;i++) {
    total++;
    if ((grid[i]||0) === template[i]) match++;
  }
  return match/total;
}

function scanStarPatterns(visibleStars, loc) {
  // visibleStars: [{name,x,y,mag}]
  const results = [];
  const pts = visibleStars.slice(0, 28); // limit for performance
  if (pts.length < 4) return results;
  // sample small groups by proximity
  for (let i=0;i<pts.length;i++) {
    const base = pts[i];
    const neighbors = pts
      .map((p, idx) => ({p, idx, d: Math.hypot(p.x-base.x, p.y-base.y)}))
      .filter(o => o.idx !== i && o.d > 10 && o.d < Math.min(window.innerWidth, window.innerHeight) * 0.35)
      .sort((a,b)=>a.d-b.d)
      .slice(0,6)
      .map(o=>o.p);
    if (neighbors.length < 3) continue;
    // test combinations of 4-5 points
    const group = [base, ...neighbors.slice(0,4)];
    const grid = pointsToGrid(group, 3, 5);
    if (!grid) continue;
    let best = null;
    for (const [glyph, tpl] of Object.entries(GLYPH_TEMPLATES)) {
      const sc = scoreGrid(grid, tpl);
      if (!best || sc > best.score) best = { glyph, score: sc };
    }
    if (best && best.score >= 0.78) {
      results.push({
        glyph: best.glyph,
        score: Number(best.score.toFixed(3)),
        stars: group.map(p=>p.name),
        at: new Date().toISOString(),
        location: { lat: loc.lat, lon: loc.lon, city: loc.city || '', country: loc.country || '' },
      });
    }
  }
  // dedupe by glyph+stars signature
  const seen = new Set();
  return results.filter(r => {
    const k = r.glyph + '|' + r.stars.slice().sort().join(',');
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).slice(0, 20);
}

function saveFindings(findings) {
  if (!findings.length) return;
  try {
    const key = 'xlerion.star-scan.findings';
    const prev = JSON.parse(localStorage.getItem(key) || '[]');
    const merged = [...prev, ...findings].slice(-500);
    localStorage.setItem(key, JSON.stringify(merged));
    localStorage.setItem('xlerion.star-scan.last', JSON.stringify({ at: new Date().toISOString(), count: merged.length }));
  } catch {}
}

export function ParticlesBackground() {
  const canvasRef = useRef(null);
  const [loc, setLoc] = useState({ lat: 4.711, lon: -74.0721, city: 'Bogota', country: 'Colombia' });
  const [locReady, setLocReady] = useState(false);
  const locReadyRef = useRef(false);
  const [scanInfo, setScanInfo] = useState({ count: 0, last: null });
  const scanStateRef = useRef({ running:false, progress:0, current:null, speed:50, hit:null, done:false });
  const camRef = useRef({ x:0, y:0, zoom:1, tx:0, ty:0, tzoom:1, targetName:null });
  const sectionTargetRef = useRef('home');
  const viewRef = useRef({ phase: 'overview', travel: 0, fromLat: 0, fromLon: 0, toLat: 4.711, toLon: -74.0721 });

  useEffect(() => {
    let cancelled = false;
    const startTravel = (nextLoc) => {
      if (cancelled) return;
      const v = viewRef.current;
      v.toLat = nextLoc.lat; v.toLon = nextLoc.lon;
      v.phase = 'travel'; v.travel = 0;
      setLoc(nextLoc);
      locReadyRef.current = true;
      setLocReady(true);
    };
    const fallbackIp = async () => {
      try {
        const r = await fetch('https://ipwho.is/?fields=success,latitude,longitude,city,country,region');
        const d = await r.json();
        if (d && d.success && typeof d.latitude === 'number') {
          return { lat: d.latitude, lon: d.longitude, city: d.city || d.region || '', country: d.country || '', source: 'ip' };
        }
      } catch {}
      return { lat: 4.711, lon: -74.0721, city: 'Bogota', country: 'Colombia', source: 'fallback' };
    };
    const timer = setTimeout(async () => {
      if (!cancelled && !locReadyRef.current) startTravel(await fallbackIp());
    }, 7000);

    (async () => {
      // Prefer precise browser geolocation
      if (navigator.geolocation) {
        try {
          const pos = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 7000, maximumAge: 300000 });
          });
          if (!cancelled && pos?.coords) {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            // reverse-ish label via ipwho not needed; keep coordinates accurate
            let city = '';
            let country = '';
            try {
              const r = await fetch(`https://ipwho.is/?fields=success,city,country,region`);
              const d = await r.json();
              if (d && d.success) { city = d.city || d.region || ''; country = d.country || ''; }
            } catch {}
            startTravel({ lat, lon, city: city || 'Tu ubicación', country, source: 'gps' });
            clearTimeout(timer);
            return;
          }
        } catch {}
      }
      const ipLoc = await fallbackIp();
      if (!cancelled) startTravel(ipLoc);
      clearTimeout(timer);
    })();

    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  useEffect(() => {
    const onScan = (e) => { scanStateRef.current = { ...scanStateRef.current, ...(e.detail||{}) }; };
    window.addEventListener('xlerion:star-scan-state', onScan);
    return () => window.removeEventListener('xlerion:star-scan-state', onScan);
  }, []);

  useEffect(() => {
    const map = {
      home: ['Vega','Deneb','Altair'],
      soluciones: ['Rigel','Betelgeuse','Bellatrix','Alnitak','Mintaka'],
      casos: ['Dubhe','Merak','Phecda','Alioth','Mizar','Alkaid'],
      impacto: ['Acrux','Mimosa','Gacrux'],
      arquitectura: ['Antares','Shaula','Sargas','Dschubba'],
      liderazgo: ['Alpha Centauri','Hadar','Menkent'],
      contacto: ['Sirius','Procyon','Canopus','Adhara'],
      'star-scan': ['Polaris','Kochab','Dubhe'],
      'game-studio': ['Schedar','Caph','Navi']
    };
    const onTarget = (e) => {
      const section = e?.detail?.section || 'home';
      sectionTargetRef.current = section;
      let names = map[section] || map.home;
      try {
        const findings = JSON.parse(localStorage.getItem('xlerion.star-scan.findings') || '[]');
        // prefer a finding associated to section index, else last
        const idxMap = { home:0, soluciones:1, casos:2, impacto:3, arquitectura:4, liderazgo:5, contacto:6, 'star-scan':7, 'game-studio':8 };
        const pick = findings[idxMap[section] % Math.max(1, findings.length)] || findings.at(-1);
        if (pick && Array.isArray(pick.stars) && pick.stars.length) names = [...new Set([...pick.stars, ...names])];
      } catch {}
      camRef.current.targetNames = names;
      camRef.current.section = section;
    };
    window.addEventListener('xlerion:camera-target', onTarget);
    onTarget({ detail: { section: 'home' } });
    return () => window.removeEventListener('xlerion:camera-target', onTarget);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let raf = null;
    let lastScan = 0;

    const resize = () => {
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = width; canvas.height = height;
    };

    const draw = () => {
      ctx.clearRect(0,0,width,height);
      const g = ctx.createRadialGradient(width*0.7, height*0.25, 0, width*0.7, height*0.25, Math.max(width,height)*0.7);
      g.addColorStop(0,'rgba(0,233,250,0.07)');
      g.addColorStop(0.5,'rgba(30,20,60,0.03)');
      g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0,0,width,height);

      const now = new Date();
      const view = viewRef.current;
      if (view.phase === 'travel') {
        view.travel = Math.min(1, view.travel + 0.004); // visible travel speed
        if (view.travel >= 1) view.phase = 'local';
      }
      const travel = view.phase === 'local' ? 1 : view.travel;
      const phase = view.phase;

      const projectOverview = (raHours, decDeg) => {
        // full celestial sphere map around Earth
        const x = ((raHours / 24) * width);
        const y = height * 0.5 - (decDeg / 90) * (height * 0.38);
        return { x, y, alt: 1 };
      };

      const drawOverview = (alpha=1) => {
        ctx.save();
        ctx.globalAlpha = alpha;
        // subtle earth/globe
        const cx = width*0.5, cy = height*0.52;
        const R = Math.min(width,height)*0.22;
        const earthGrad = ctx.createRadialGradient(cx-R*0.3, cy-R*0.3, R*0.2, cx, cy, R);
        earthGrad.addColorStop(0,'rgba(40,120,180,0.18)');
        earthGrad.addColorStop(1,'rgba(0,30,60,0.05)');
        ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fillStyle = earthGrad; ctx.fill();
        ctx.strokeStyle = 'rgba(0,233,250,0.12)'; ctx.lineWidth = 1; ctx.stroke();
        // latitude/longitude lines
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        for (let lat=-60; lat<=60; lat+=30) { ctx.beginPath(); ctx.ellipse(cx,cy + (lat/90)*R*0.95, R*Math.cos(toRad(lat))*0.98, R*0.18*Math.cos(toRad(lat)), 0, 0, Math.PI*2); ctx.stroke(); }
        for (let i=0;i<6;i++){ const a=(i/6)*Math.PI; ctx.beginPath(); ctx.ellipse(cx,cy,R*0.15,R, a,0,Math.PI*2); ctx.stroke(); }

        // stars around earth
        for (const [name, ra, dec, mag] of STARS) {
          const p = projectOverview(ra, dec);
          // push stars outside globe center area a bit for readability
          const dx = p.x - cx, dy = p.y - cy;
          const dist = Math.sqrt(dx*dx+dy*dy) || 1;
          const minDist = R*1.25;
          const px = dist < minDist ? cx + (dx/dist)*minDist : p.x;
          const py = dist < minDist ? cy + (dy/dist)*minDist : p.y;
          const bright = Math.max(0.25, 1.2 - mag*0.25);
          const r = Math.max(0.7, 2.0 - mag*0.3);
          ctx.beginPath(); ctx.arc(px, py, r*2.2, 0, Math.PI*2);
          ctx.fillStyle = `rgba(140,245,255,${0.08*bright})`; ctx.fill();
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI*2);
          ctx.fillStyle = `rgba(220,250,255,${0.45 + 0.35*bright})`; ctx.fill();
        }

        // target location marker on earth
        const lat = view.toLat, lon = view.toLon;
        const markerX = cx + (lon/180) * R * 0.85;
        const markerY = cy - (lat/90) * R * 0.85;
        const pulse = 6 + Math.sin(Date.now()/220)*2;
        ctx.beginPath(); ctx.arc(markerX, markerY, pulse, 0, Math.PI*2);
        ctx.strokeStyle = 'rgba(0,233,250,0.8)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(markerX, markerY, 2.5, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(0,233,250,0.95)'; ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.font = '11px Segoe UI, Noto Sans, sans-serif';
        ctx.fillText(locReadyRef.current ? (loc.city || 'Ubicación') : 'Buscando ubicación...', markerX + 10, markerY - 10);

        // status text
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillText(locReadyRef.current ? 'Ubicación detectada. Viajando al cielo local...' : 'Buscando ubicación y mapa estelar...', 14, height - 86);
        ctx.restore();
      };

      // local sky calculation (existing)
      const basePoints = new Map();
      const visible = [];
      for (const [name, ra, dec, mag] of STARS) {
        const p = project(ra, dec, now, loc.lat, loc.lon, width, height);
        if (!p) continue;
        basePoints.set(name, { ...p, mag });
        visible.push({ name, x: p.x, y: p.y, mag });
      }
      const cam = camRef.current;
      const section = sectionTargetRef.current || 'home';
      const scan = scanStateRef.current;
      let targets = (cam.targetNames || []).map(n => basePoints.get(n)).filter(Boolean);

      // During scan: follow current/hit pattern
      let scanTargets = [];
      if (scan?.running || (scan?.done && scan?.hit?.stars)) {
        if (Array.isArray(scan?.hit?.stars) && scan.hit.stars.length) {
          scanTargets = scan.hit.stars.map(n => basePoints.get(n)).filter(Boolean);
        } else if (scan?.current && basePoints.get(scan.current)) {
          const cur = basePoints.get(scan.current);
          // include nearest visible stars around current for framing
          const near = Array.from(basePoints.entries())
            .filter(([n]) => n !== scan.current)
            .map(([n,p]) => ({ n, p, d: Math.hypot(p.x-cur.x, p.y-cur.y) }))
            .sort((a,b)=>a.d-b.d).slice(0,2).map(x=>x.p);
          scanTargets = [cur, ...near];
        }
      }
      if (scanTargets.length) targets = scanTargets;

      if (!targets.length) {
        const visibleList = Array.from(basePoints.values());
        if (visibleList.length) {
          const seed = (sectionTargetRef.current || 'home').split('').reduce((a,c)=>a+c.charCodeAt(0),0);
          const startIdx = seed % visibleList.length;
          targets = [visibleList[startIdx], visibleList[(startIdx+3)%visibleList.length], visibleList[(startIdx+7)%visibleList.length]].filter(Boolean);
        }
      }
      const zoomMap = { home:1.08, soluciones:1.16, casos:1.24, impacto:1.32, arquitectura:1.2, liderazgo:1.28, contacto:1.12, 'star-scan':1.4, 'game-studio':1.18 };
      if (targets.length) {
        const cxT = targets.reduce((a,p)=>a+p.x,0)/targets.length;
        const cyT = targets.reduce((a,p)=>a+p.y,0)/targets.length;
        // frame bounding box
        let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
        for (const p of targets) { if(p.x<minX)minX=p.x; if(p.y<minY)minY=p.y; if(p.x>maxX)maxX=p.x; if(p.y>maxY)maxY=p.y; }
        const bw = Math.max(80, maxX-minX), bh = Math.max(80, maxY-minY);
        const fit = Math.min((width*0.32)/bw, (height*0.28)/bh);
        const framedZoom = Math.max(1.1, Math.min(2.8, fit));
        cam.tx = (width/2 - cxT) * 0.45;
        cam.ty = (height*0.52 - cyT) * 0.45;
        cam.tzoom = scanTargets.length ? framedZoom : (zoomMap[section] || 1.15);
      } else {
        cam.tx = 0; cam.ty = 0; cam.tzoom = zoomMap[section] || 1.05;
      }
      cam.x += (cam.tx - cam.x) * 0.06;
      cam.y += (cam.ty - cam.y) * 0.06;
      cam.zoom += (cam.tzoom - cam.zoom) * 0.06;
      const points = new Map();
      const transform = (p) => ({ x: (p.x - width/2) * cam.zoom + width/2 + cam.x, y: (p.y - height*0.52) * cam.zoom + height*0.52 + cam.y });
      for (const [name, p] of basePoints.entries()) points.set(name, { ...transform(p), mag: p.mag });
      for (let i=0;i<visible.length;i++) { const t = transform(visible[i]); visible[i].x = t.x; visible[i].y = t.y; }

      if (phase !== 'local') {
        drawOverview(1 - travel*0.85);
      }
      if (travel > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, travel*1.2);
        for (const [name, p] of points.entries()) {
          const mag = p.mag ?? 2;
          const bright = Math.max(0.25, 1.2 - mag*0.25);
          const r = Math.max(0.7, 2.2 - mag*0.35) * (1 + (cam.zoom-1)*0.2);
          ctx.beginPath(); ctx.arc(p.x, p.y, r*2.6, 0, Math.PI*2);
          ctx.fillStyle = `rgba(140, 245, 255, ${0.10*bright})`; ctx.fill();
          ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI*2);
          ctx.fillStyle = `rgba(220, 250, 255, ${0.55 + 0.35*bright})`; ctx.fill();
        }
        ctx.lineWidth = 0.8;
        for (const [a,b] of LINES) {
          const p1 = points.get(a), p2 = points.get(b);
          if (!p1 || !p2) continue;
          ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y);
          ctx.strokeStyle = 'rgba(0, 233, 250, 0.28)'; ctx.stroke();
        }
        const tnames = cam.targetNames || [];
        if (tnames.length) {
          const tpts = tnames.map(n => points.get(n)).filter(Boolean);
          if (tpts.length > 1) {
            ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(tpts[0].x, tpts[0].y);
            for (let i=1;i<tpts.length;i++) ctx.lineTo(tpts[i].x, tpts[i].y);
            ctx.stroke();
          }
          for (const n of tnames) {
            const pnt = points.get(n); if (!pnt) continue;
            ctx.beginPath(); ctx.arc(pnt.x,pnt.y,8,0,Math.PI*2);
            ctx.strokeStyle='rgba(0,233,250,0.55)'; ctx.stroke();
            ctx.fillStyle='rgba(255,255,255,0.75)'; ctx.font='10px Segoe UI, Noto Sans, sans-serif';
            ctx.fillText(n, pnt.x+8, pnt.y-8);
          }
        }
        ctx.beginPath();
        ctx.ellipse(width/2, height*0.52, Math.min(width,height)*0.52, Math.min(width,height)*0.52, 0, 0, Math.PI*2);
        ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
      }

      ctx.font = '11px Segoe UI, Noto Sans, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      const locName = loc.city ? `${loc.city}${loc.country ? ', '+loc.country : ''}` : 'Tu ubicación';
      const precision = loc.source === 'gps' ? ' · GPS' : (loc.source === 'ip' ? ' · IP aprox.' : '');
      const label = (phase === 'local' ? (`Cielo sobre ${locName}${precision}`) : (locReadyRef.current ? `Acercando a ${locName}${precision}` : 'Mapa estelar global')) + ' - ' + section;
      ctx.fillText(label, 14, height - 86);

      // live algorithm visualization (scan declared above)
      if (scan && (scan.running || scan.done)) {
        const t = Date.now() / 1000;
        const sweepY = ((t * (12 + (scan.speed||50) * 0.8)) % (height + 120)) - 60; // slower/visible
        const grad2 = ctx.createLinearGradient(0, sweepY-40, 0, sweepY+40);
        grad2.addColorStop(0,'rgba(0,233,250,0)');
        grad2.addColorStop(0.5,'rgba(0,233,250,0.10)');
        grad2.addColorStop(1,'rgba(0,233,250,0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, sweepY-40, width, 80);
        let currentPt = null;
        if (scan.current && points.get(scan.current)) currentPt = points.get(scan.current);
        if (currentPt) {
          ctx.beginPath(); ctx.arc(currentPt.x, currentPt.y, 18 + Math.sin(t*6)*4, 0, Math.PI*2);
          ctx.strokeStyle = 'rgba(0,233,250,0.75)'; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.beginPath(); ctx.arc(currentPt.x, currentPt.y, 4, 0, Math.PI*2);
          ctx.fillStyle = 'rgba(0,233,250,0.95)'; ctx.fill();
          ctx.font = '11px Segoe UI, Noto Sans, sans-serif';
          ctx.fillStyle = 'rgba(0,233,250,0.9)';
          ctx.fillText('SCAN: ' + scan.current, currentPt.x + 10, currentPt.y - 10);
        }
        if (scan.hit && Array.isArray(scan.hit.stars)) {
          const pts = scan.hit.stars.map(n => points.get(n)).filter(Boolean);
          if (pts.length >= 2) {
            ctx.strokeStyle = 'rgba(168,85,247,0.8)'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
            for (let i=1;i<pts.length;i++) ctx.lineTo(pts[i].x, pts[i].y);
            ctx.stroke();
            for (const pnt of pts) { ctx.beginPath(); ctx.arc(pnt.x,pnt.y,6,0,Math.PI*2); ctx.strokeStyle='rgba(168,85,247,0.9)'; ctx.stroke(); }
            ctx.fillStyle = 'rgba(216,180,254,0.95)';
            ctx.fillText('MATCH ' + (scan.hit.glyph||'?') + ' ' + Math.round((scan.hit.score||0)*100) + '%', 14, height - 66);
          }
        }
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.fillText((scan.running ? 'Escaneando...' : 'Escaneo completo') + ' ' + (scan.progress||0) + '%  |  velocidad ' + (scan.speed||50) + '%', 14, height - 46);
      }

      // periodic scan
      const ts = Date.now();
      if (ts - lastScan > 15000) {
        lastScan = ts;
        const findings = scanStarPatterns(visible, loc);
        if (findings.length) saveFindings(findings);
        try {
          const last = JSON.parse(localStorage.getItem('xlerion.star-scan.last') || 'null');
          setScanInfo({ count: last?.count || 0, last: last?.at || null, foundNow: findings.length });
        } catch {}
      }
    };

    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    resize();
    window.addEventListener('resize', resize);
    if (reduceMotion) { draw(); } else { loop(); }
    return () => { window.removeEventListener('resize', resize); if (raf) cancelAnimationFrame(raf); };
  }, [loc]);

  const exportFindings = () => {
    try {
      const data = localStorage.getItem('xlerion.star-scan.findings') || '[]';
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'xlerion-star-scan-findings.json'; a.click();
      URL.revokeObjectURL(url);
    } catch {}
  };

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
      <div className="fixed right-3 bottom-[96px] md:bottom-[92px] z-[5] pointer-events-auto">
        <button onClick={() => window.dispatchEvent(new CustomEvent('xlerion:open-app', { detail: 'star-scan' }))} className="rounded-lg border border-white/10 bg-[#0b0d10]/60 backdrop-blur px-2.5 py-2 text-[10px] text-white/60 font-mono text-left hover:bg-[#0b0d10]/80 transition-colors">
          <div className="flex items-center gap-2">
            <span className="inline-flex w-5 h-5 items-center justify-center rounded border border-[#00e9fa]/30 text-[#00e9fa]">+</span>
            <span>Star scan: {scanInfo.count || 0} hallazgos</span>
          </div>
          <div className="mt-1 text-[#00e9fa]/70">Abrir interprete</div>
        </button>
      </div>
    </>
  );
}

export default ParticlesBackground;

