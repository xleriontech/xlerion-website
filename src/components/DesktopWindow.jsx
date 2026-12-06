import React from 'react';

export default function DesktopWindow({ title, icon = '▣', children, className = '' }) {
  return (
    <div className={`px-3 md:px-6 py-3 md:py-5 ${className}`} data-reveal>
      <div className="mx-auto max-w-[96rem] rounded-2xl border border-white/15 bg-[#0b0d10]/88 backdrop-blur-sm shadow-2xl shadow-black/40 overflow-hidden">
        <div className="h-11 px-3 md:px-4 flex items-center gap-3 border-b border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/20" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] border border-black/20" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] border border-black/20" />
          </div>
          <div className="flex items-center gap-2 min-w-0 text-sm text-white/80">
            <span className="text-[#00e9fa] text-xs" aria-hidden="true">{icon}</span>
            <span className="truncate font-medium">{title}</span>
          </div>
          <div className="ml-auto hidden sm:flex items-center gap-2 text-white/35 text-xs font-mono select-none">
            <span className="px-2 py-0.5 rounded border border-white/10">—</span>
            <span className="px-2 py-0.5 rounded border border-white/10">□</span>
            <span className="px-2 py-0.5 rounded border border-white/10">×</span>
          </div>
        </div>
        <div className="relative">
          {children}
        </div>
      </div>
    </div>
  );
}
