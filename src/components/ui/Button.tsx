import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'watch';
  timestamp?: string;
  onClick?: () => void;
};

const base =
  'inline-flex items-center gap-2 rounded-pill px-7 py-3 font-bold transition ' +
  'focus:outline-none focus-visible:ring-4 focus-visible:ring-tn-cyan/60';

const styles = {
  primary: 'bg-tn-amber text-tn-ink hover:brightness-110 hover:-translate-y-0.5',
  secondary: 'border border-tn-cyan/80 text-tn-cyan hover:bg-tn-cyan/10',
  watch: 'border border-tn-cyan/60 text-tn-text hover:bg-tn-cyan/10',
};

export function Button({ children, to, href, variant = 'primary', timestamp, onClick }: Props) {
  const cls = `${base} ${styles[variant]}`;
  const inner = (
    <>
      {variant === 'watch' && <PlayGlyph />}
      {children}
      {timestamp && <span className="latin text-sm opacity-70">{timestamp}</span>}
    </>
  );
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>;
  return <button type="button" onClick={onClick} className={cls}>{inner}</button>;
}

function PlayGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 8l6 4-6 4z" fill="currentColor" />
    </svg>
  );
}
