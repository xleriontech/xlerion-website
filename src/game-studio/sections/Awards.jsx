import { AWARDS, QUOTES, SCORES } from '../data/content';
import { Em, Marquee, Overline, Reveal, SectionTitle } from '../components/ui';

function Laurel({ className }) {
  const leaves = Array.from({ length: 6 }, (_, i) => {
    const deg = 118 + i * 25;
    const th = (deg * Math.PI) / 180;
    return { x: 50 + Math.cos(th) * 30, y: 40 + Math.sin(th) * 30, rot: deg + 62 };
  });
  const branch = (
    <g>
      {leaves.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx="7.5" ry="3" transform={`rotate(${l.rot} ${l.x} ${l.y})`} />
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 100 80" className={className} fill="currentColor" aria-hidden="true">
      {branch}
      <g transform="translate(100 0) scale(-1 1)">{branch}</g>
    </svg>
  );
}

function QuotePill({ text, source, score }) {
  return (
    <figure className="mx-2 flex items-center gap-5 rounded-full border border-[var(--rule)] bg-[var(--panel)] py-2.5 pl-6 pr-2.5">
      <blockquote className="whitespace-nowrap text-[clamp(1.05rem,0.9rem_+_0.6vw,1.6rem)] font-medium tracking-tight">«{text}»</blockquote>
      <figcaption className="flex items-center gap-2 whitespace-nowrap">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-soft)]">{source}</span>
        <span className="rounded-full bg-[#0c0c0e] px-3 py-1.5 font-mono text-xs text-[#00e9fa]">{score}</span>
      </figcaption>
    </figure>
  );
}

export function Awards() {
  return (
    <section id="premios" data-section="premios" className="surface-paper relative overflow-hidden bg-[var(--canvas)]">
      <div className="shell pb-14 pt-24 md:pb-20 md:pt-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Overline index="08">Premios y prensa</Overline>
            <SectionTitle className="mt-8" lead="27 premios." soft="Un solo objetivo: el jugador." />
          </div>
          <div className="grid grid-cols-3 gap-3 self-end lg:col-span-5">
            {SCORES.map((s) => (
              <div key={s.label} className="rounded-2xl border border-[var(--rule)] bg-[var(--panel)] p-4">
                <p className="text-[clamp(1.8rem,1.4rem_+_1vw,2.6rem)] font-medium leading-none tracking-[-0.04em]">{s.value}</p>
                <p className="mt-2 text-xs leading-snug text-[var(--ink-soft)]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3 border-y border-[var(--rule)] py-8">
        <Marquee duration={70}>
          {QUOTES.map((q) => (
            <QuotePill key={q.source} {...q} />
          ))}
        </Marquee>
        <Marquee duration={80} reverse>
          {[...QUOTES].reverse().map((q) => (
            <QuotePill key={q.source} {...q} />
          ))}
        </Marquee>
      </div>

      <div className="shell py-16 md:py-24">
        <div className="grid border-l border-t border-[var(--rule)] sm:grid-cols-2 lg:grid-cols-3">
          {AWARDS.map((a, i) => (
            <Reveal key={a.title + a.year} delay={(i % 3) * 80} className="border-b border-r border-[var(--rule)]">
              <article className="group flex h-full flex-col gap-10 p-6 transition-colors duration-500 hover:bg-[#0c0c0e] hover:text-[#f1f0ea] md:p-8">
                <div className="flex items-start justify-between">
                  <Laurel className="h-14 w-16 text-[var(--ink)] transition-colors duration-500 group-hover:text-[#00e9fa]" />
                  <span className="font-mono text-[11px] text-[var(--ink-soft)] group-hover:text-white/60">{a.year}</span>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-soft)] group-hover:text-white/60">{a.event}</p>
                  <p className="mt-2 text-2xl font-medium leading-tight tracking-[-0.03em]">{a.title}</p>
                  <p className="mt-2 text-lg text-[var(--ink-soft)] group-hover:text-white/70">
                    <Em>{a.game}</Em>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
