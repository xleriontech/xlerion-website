import React, { useEffect, useState } from 'react';

const BIOS_LINES = [
  'Xlerion BIOS v1.0.26',
  'Checking memory... OK',
  'Loading modules: web / apps / ia / 3d ... OK',
  'Network: Bogotá, Colombia ... CONNECTED',
  'Security: Ley 1581 Habeas Data ... ENABLED',
  'Booting Xlerion OS...'
];

export default function BootScreen({ onDone }) {
  const [stage, setStage] = useState('bios'); // bios | loading | welcome | done
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timers = [];
    BIOS_LINES.forEach((line, i) => {
      timers.push(setTimeout(() => setLines((prev) => [...prev, line]), 350 + i * 420));
    });
    timers.push(setTimeout(() => setStage('loading'), 350 + BIOS_LINES.length * 420 + 500));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (stage !== 'loading') return;
    let p = 0;
    const id = setInterval(() => {
      p += Math.floor(Math.random() * 12) + 8;
      if (p >= 100) {
        p = 100;
        setProgress(100);
        clearInterval(id);
        setTimeout(() => setStage('welcome'), 400);
      } else setProgress(p);
    }, 180);
    return () => clearInterval(id);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'welcome') return;
    const t = setTimeout(() => { setStage('done'); onDone?.(); }, 1800);
    return () => clearTimeout(t);
  }, [stage, onDone]);

  if (stage === 'done') return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#050607] text-white flex items-center justify-center">
      {stage === 'bios' && (
        <div className="w-full max-w-3xl px-6 font-mono text-sm md:text-base">
          <div className="mb-6 text-[#00e9fa]">Xlerion BIOS</div>
          <div className="space-y-2 text-[#9ad7dd]">
            {lines.map((l, i) => <div key={i}>{l}</div>)}
            <div className="inline-block w-2 h-4 bg-[#00e9fa] animate-pulse align-middle ml-1" />
          </div>
        </div>
      )}

      {stage === 'loading' && (
        <div className="w-full max-w-md px-6 text-center">
          <div className="mx-auto w-20 h-20 rounded-2xl bg-[#0d1114] border border-[#00e9fa]/40 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(0,233,250,0.15)]">
            <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="w-12 h-12 object-contain" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Xlerion OS</h2>
          <p className="text-white/55 text-sm mb-6">Iniciando sistema...</p>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden border border-white/10">
            <div className="h-full bg-[linear-gradient(90deg,#00e9fa,#4f8cff)] transition-all duration-200" style={{ width: progress + '%' }} />
          </div>
          <p className="mt-3 text-xs font-mono text-white/40">{progress}%</p>
        </div>
      )}

      {stage === 'welcome' && (
        <div className="w-full max-w-md px-6 text-center">
          <div className="mx-auto w-20 h-20 rounded-full bg-[#00e9fa]/10 border border-[#00e9fa]/30 flex items-center justify-center mb-6">
            <img src="/LogoX_mark.svg" alt="" aria-hidden="true" className="w-11 h-11 object-contain" />
          </div>
          <p className="text-white/55 text-sm mb-2">Inicio de sesión automático</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Bienvenido a Xlerion</h2>
          <p className="mt-4 text-[#00e9fa]/80 text-sm font-mono">Cargando escritorio...</p>
        </div>
      )}
    </div>
  );
}

