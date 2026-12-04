import React from 'react';

export function cn(...args) {
  return args.flat().filter(Boolean).join(' ');
}

export const MARK_PATHS = [
  "M4 6H18L60 58H46Z",
  "M46 6H60L40.5 30.14L33.5 21.48Z",
  "M23.5 33.86L30.5 42.52L18 58H4Z",
];

export function XMark({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
      {MARK_PATHS.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

export function RollText({ children, className, hoverClass }) {
  return (
    <span className={cn('relative inline-flex overflow-hidden whitespace-nowrap align-top', className)}>
      <span className="block transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{children}</span>
      <span aria-hidden="true" className={cn('absolute inset-0 block translate-y-full transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0', hoverClass)}>
        {children}
      </span>
    </span>
  );
}

export const pad = (n) => String(n).padStart(2, '0');
