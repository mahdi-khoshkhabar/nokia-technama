import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      <a href="#main"
         className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60]
                    focus:rounded-pill focus:bg-tn-amber focus:px-5 focus:py-2 focus:text-tn-ink">
        پرش به محتوای اصلی
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-10">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
