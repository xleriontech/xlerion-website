import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GLOSSARY } from '../data/glossary';
import { useLanguage } from '../context/LanguageContext';

/**
 * Envuelve un término técnico y muestra un globo explicativo al hover/focus.
 * Uso: <Term k="iot">IoT</Term>
 */
export default function Term({ k, children, className = '' }) {
  const { lang } = useLanguage();
  const entry = GLOSSARY[k];
  const id = useId();
  const ref = useRef(null);
  const tipRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, placement: 'top' });

  const updatePos = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const tipW = 340;
    const margin = 12;
    const vw = window.innerWidth;
    let left = r.left + r.width / 2 - tipW / 2;
    left = Math.max(margin, Math.min(left, vw - tipW - margin));
    const spaceAbove = r.top;
    const placement = spaceAbove > 180 ? 'top' : 'bottom';
    const top = placement === 'top' ? r.top - 8 : r.bottom + 8;
    setPos({ top, left, placement, width: Math.min(tipW, vw - margin * 2) });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePos();
    const onScroll = () => updatePos();
    const onResize = () => updatePos();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [open, updatePos]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (ref.current?.contains(e.target) || tipRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('touchstart', onDoc);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('touchstart', onDoc);
    };
  }, [open]);

  if (!entry) return <>{children}</>;

  const tip = open ? createPortal(
    <div
      ref={tipRef}
      id={id}
      role="tooltip"
      className="fixed z-[9999] pointer-events-auto"
      style={{ top: pos.top, left: pos.left, width: pos.width, transform: pos.placement === 'top' ? 'translateY(-100%)' : 'none' }}
    >
      <div className="rounded-xl border border-[#00e9fa]/30 bg-[#081018]/95 backdrop-blur-md shadow-2xl shadow-black/40 p-4 text-left">
        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#00e9fa] mb-1">Término técnico</div>
        <div className="text-sm font-semibold text-white leading-snug">{lang === 'en' && entry.term_en ? entry.term_en : entry.term}</div>
        <p className="text-xs text-gray-300 leading-relaxed mt-2">{lang === 'en' && entry.def_en ? entry.def_en : entry.def}</p>
        <div className="mt-3 rounded-lg border border-white/[0.08] bg-white/[0.03] p-3">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#D4A373] mb-1">{lang === 'en' ? 'Real-life example' : 'Ejemplo en la vida real'}</div>
          <p className="text-xs text-gray-400 leading-relaxed m-0">{lang === 'en' && entry.example_en ? entry.example_en : entry.example}</p>
        </div>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <>
      <span
        ref={ref}
        tabIndex={0}
        role="button"
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        className={`inline cursor-help border-b border-dotted border-[#00e9fa]/60 text-inherit hover:text-[#00e9fa] hover:border-[#00e9fa] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e9fa]/60 rounded-sm transition-colors ${className}`}
        onMouseEnter={() => { updatePos(); setOpen(true); }}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => { updatePos(); setOpen(true); }}
        onBlur={() => setOpen(false)}
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); updatePos(); setOpen((v) => !v); }}
        onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen((v) => !v); } }}
      >
        {children}
      </span>
      {tip}
    </>
  );
}


/**
 * Auto-wraps known glossary terms in a plain text string.
 * Usage: <AutoTerms text="Usamos IoT y Blockchain..." />
 * Or: <AutoTerms>Usamos IoT y Blockchain...</AutoTerms>
 */
const TERM_KEYS_SORTED = Object.keys(GLOSSARY).sort((a, b) => (GLOSSARY[b].term.length - GLOSSARY[a].term.length));

function buildMatchers() {
  return TERM_KEYS_SORTED.map((k) => {
    const g = GLOSSARY[k];
    // match the key label forms: term before parenthesis, common short forms, and the key itself
    const labels = new Set();
    const main = g.term.split('(')[0].trim();
    if (main) labels.add(main);
    const paren = g.term.match(/\(([^)]+)\)/);
    if (paren) labels.add(paren[1].trim());
    labels.add(k.replace(/-/g, ' '));
    // add common aliases
    const aliases = {
      iot: ['IoT'], blockchain: ['Blockchain', 'blockchain'], 'smart-contract': ['Smart Contract', 'Smart Contracts', 'contratos inteligentes', 'contrato inteligente'],
      dao: ['DAO'], erc20: ['ERC-20'], polygon: ['Polygon'], rag: ['RAG'], api: ['API', 'APIs'], saas: ['SaaS'], mvp: ['MVP'], kpi: ['KPI', 'KPIs'],
      nps: ['NPS'], esg: ['ESG'], proptech: ['PropTech'], fintech: ['Fintech'], 'bre-b': ['Bre-B'], wava: ['Wava'], pwa: ['PWA'],
      'edge-computing': ['Edge Computing', 'edge computing'], websocket: ['WebSocket', 'WebSockets'], 'ci-cd': ['CI/CD'], poc: ['PoC'],
      nda: ['NDA'], sla: ['SLA'], roi: ['ROI'], nft: ['NFT', 'NFTs'], token: ['token', 'tokens', 'Token'], tokenomics: ['Tokenomics', 'tokenomics'],
      staking: ['Staking', 'staking'], airdrop: ['Airdrop', 'airdrops'], wallet: ['Wallet', 'wallet', 'billetera digital'],
      'split-checkout': ['Split Checkout', 'split checkout', 'carrito bifurcado'], capex: ['CAPEX'], opex: ['OPEX'], adr: ['ADR'], revpar: ['RevPAR'],
      rnt: ['RNT'], ptar: ['PTAR'], ntc6503: ['NTC 6503'], ciiu: ['CIIU'], 'ley-1258': ['Ley 1258 de 2008', 'Ley 1258', 'S.A.S.'], spv: ['SPV'],
      'due-diligence': ['Due Diligence', 'diligencia debida'], llm: ['LLM', 'LLMs'], dashboard: ['Dashboard', 'dashboard', 'tablero de control'],
      onchain: ['On-chain', 'on-chain'], offchain: ['Off-chain', 'off-chain'], crowdfunding: ['Crowdfunding', 'crowdfunding'],
      webgl: ['WebGL', 'webgl'], 'three-js': ['Three.js', 'three.js'], react: ['React'], postgresql: ['PostgreSQL'], json: ['JSON'],
      rest: ['REST', 'API REST'], tls: ['TLS', 'TLS 1.3'], 'aes-256': ['AES-256', 'cifrado AES-256'], vpc: ['VPC', 'VPC privada'],
      docker: ['Docker', 'contenedor', 'contenedores'], gps: ['GPS', 'Geolocalización', 'geolocalización'], qr: ['QR', 'código QR'],
      digitaltwin: ['Gemelo Digital', 'gemelo digital', 'Digital Twin'], bim: ['BIM'], cad: ['CAD'], zigbee: ['Zigbee'],
      ota: ['OTA', 'OTAs'], crm: ['CRM'], 'kyc-aml': ['KYC', 'AML', 'KYC / AML'], etl: ['ETL'], sdk: ['SDK'], seo: ['SEO'],
      uptime: ['Uptime', 'uptime', '99.9%'], telemetria: ['Telemetría', 'telemetría'], latencia: ['Latencia', 'latencia'],
      'on-premise': ['On-Premise', 'on-premise', 'On-premise'], pipeline: ['Pipeline', 'pipeline', 'pipelines'],
      cloud: ['Cloud', 'cloud', 'nube'], aws: ['AWS', 'Amazon Web Services'], microservicios: ['Microservicios', 'microservicios', 'microservices'],
      serverless: ['Serverless', 'serverless'], vpn: ['VPN'], ssl: ['SSL', 'SSL/TLS'], oauth: ['OAuth', 'OAuth 2.0'],
      'machine-learning': ['Machine Learning', 'machine learning', 'aprendizaje automático'], 'deep-learning': ['Deep Learning', 'deep learning', 'aprendizaje profundo'],
      'big-data': ['Big Data', 'big data'], nlp: ['NLP'], 'computer-vision': ['Computer Vision', 'computer vision', 'visión por computador', 'visión artificial'],
      ciberseguridad: ['Ciberseguridad', 'ciberseguridad', 'cybersecurity', 'Cybersecurity'], mqtt: ['MQTT'], 'opc-ua': ['OPC-UA', 'OPC UA'],
      scada: ['SCADA'], plc: ['PLC', 'PLCs'], erp: ['ERP'], b2b: ['B2B'], b2c: ['B2C'], web3: ['Web3', 'web3'],
      defi: ['DeFi', 'DeFi '], ar: ['AR', 'Realidad Aumentada'], vr: ['VR', 'Realidad Virtual'], rbac: ['RBAC'],
      mfa: ['MFA', '2FA'], sso: ['SSO'], gdpr: ['GDPR'], iso27001: ['ISO 27001', 'ISO/IEC 27001'],
      'data-lake': ['Data Lake', 'data lake', 'lago de datos'], backup: ['Backup', 'backup', 'copias de seguridad', 'copia de seguridad'],
      'open-source': ['Open Source', 'open source', 'código abierto'], 'ui-ux': ['UI/UX', 'UX/UI'],
    };
    (aliases[k] || []).forEach((a) => labels.add(a));
    const sorted = Array.from(labels).filter(Boolean).sort((a,b)=>b.length-a.length);
    const pattern = sorted.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    return { k, rx: new RegExp(`(^|[^\\wÁÉÍÓÚáéíóúÑñ])(${pattern})(?=[^\\wÁÉÍÓÚáéíóúÑñ]|$)`, 'g') };
  });
}
const MATCHERS = buildMatchers();

export function AutoTerms({ text, children, className = '' }) {
  const raw = typeof text === 'string' ? text : (typeof children === 'string' ? children : null);
  if (raw == null) {
    const v = text ?? children;
    return <>{v}</>;
  }
  if (typeof raw !== 'string') return <>{String(raw)}</>;
  // find all matches
  const hits = [];
  for (const m of MATCHERS) {
    m.rx.lastIndex = 0;
    let match;
    while ((match = m.rx.exec(raw)) !== null) {
      const start = match.index + match[1].length;
      const end = start + match[2].length;
      hits.push({ start, end, k: m.k, label: match[2] });
      if (m.rx.lastIndex === match.index) m.rx.lastIndex++;
    }
  }
  if (!hits.length) return <>{raw}</>;
  // sort and remove overlaps (longer/earlier wins)
  hits.sort((a,b)=>a.start-b.start || (b.end-b.start)-(a.end-a.start));
  const picked = [];
  let cursor = 0;
  for (const h of hits) {
    if (h.start < cursor) continue;
    picked.push(h);
    cursor = h.end;
  }
  const out = [];
  let last = 0;
  picked.forEach((h, i) => {
    if (h.start > last) out.push(raw.slice(last, h.start));
    out.push(<Term key={`${h.k}-${h.start}-${i}`} k={h.k}>{h.label}</Term>);
    last = h.end;
  });
  if (last < raw.length) out.push(raw.slice(last));
  return <span className={className}>{out}</span>;
}
