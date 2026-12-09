import { createContext, useContext, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type MotionCtx = {
  reduced: boolean;        // حالت نهایی مؤثر (سیستم یا کاربر)
  userOverride: boolean | null;
  toggle: () => void;
};

const Ctx = createContext<MotionCtx>({ reduced: false, userOverride: null, toggle: () => {} });
export const useMotion = () => useContext(Ctx);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(false);
  const [userOverride, setUserOverride] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const reduced = userOverride ?? systemReduced;

  // یک قانون سراسری GSAP: اگر reduced باشد، animationها فوری به حالت نهایی می‌پرند
  useEffect(() => {
    gsap.defaults({ ease: 'power3.out' });
    ScrollTrigger.config({ ignoreMobileResize: true });
    ScrollTrigger.refresh();
  }, [reduced]);

  const toggle = () => setUserOverride((v) => (v === null ? !systemReduced : !v));

  return (
    <Ctx.Provider value={{ reduced, userOverride, toggle }}>
      {children}
    </Ctx.Provider>
  );
}
