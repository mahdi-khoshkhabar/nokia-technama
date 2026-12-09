import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={
        'rounded-card border border-tn-line bg-tn-panel p-6 transition ' +
        'hover:border-tn-cyan/40 hover:shadow-[var(--shadow-glow)] ' + className
      }
    >
      {children}
    </div>
  );
}
