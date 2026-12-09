import { useRef, useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { useMotion } from '@/providers/MotionProvider';

export function useTilt<T extends HTMLElement = HTMLDivElement>(max = 12) {
  const ref = useRef<T>(null);
  const { reduced } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (window.matchMedia('(hover: none)').matches) return;

    const qx = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      qx(px * max * 2);
      qy(-py * max * 2);
    };
    const onLeave = () => { qx(0); qy(0); };

    gsap.set(el, { transformPerspective: 900, transformOrigin: 'center' });
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { rotationX: 0, rotationY: 0 });
    };
  }, [reduced, max]);

  return ref;
}
