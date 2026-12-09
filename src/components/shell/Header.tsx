import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { TechNamaLogo } from '@/components/brand/TechNamaLogo';
import { Button } from '@/components/ui/Button';
import { MotionToggle } from './MotionToggle';
import { ProgressBar } from './ProgressBar';

const NAV = [
  { to: '/chapters', label: 'فصل‌ها' },
  { to: '/products', label: 'محصولات' },
  { to: '/people', label: 'آدم‌ها' },
  { to: '/data', label: 'داده‌ها' },
  { to: '/sources', label: 'منابع' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-tn-line/60 bg-tn-navy/85 backdrop-blur">
      <ProgressBar />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" aria-label="تک‌نما — خانه"><TechNamaLogo /></Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                'text-sm transition ' + (isActive ? 'text-tn-cyan' : 'text-tn-muted hover:text-tn-text')
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <MotionToggle />
          <span className="hidden sm:inline-flex">
            <Button to="/watch" variant="watch">تماشای مستند</Button>
          </span>
          <button
            className="md:hidden rounded-lg border border-tn-line p-2
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-tn-cyan"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="md:hidden border-t border-tn-line px-5 py-3">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="block py-2 text-tn-muted hover:text-tn-text"
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
