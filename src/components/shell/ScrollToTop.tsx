import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On every route change, start the new page at the top.
 * Hash links (e.g. /sources#nokia-2013) scroll to their anchor instead.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      try {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView();
          return;
        }
      } catch {
        /* invalid selector — fall through to top */
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
