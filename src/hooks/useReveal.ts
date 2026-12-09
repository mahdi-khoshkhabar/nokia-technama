import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { withWillChange } from '@/hooks/useWillChange';

export function useReveal<T extends HTMLElement = HTMLDivElement>(opts?: {
  y?: number; stagger?: number; selector?: string;
}) {
  const scope = useRef<T>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const targets = opts?.selector
      ? scope.current!.querySelectorAll(opts.selector)
      : [scope.current!];

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }
    gsap.from(targets, {
      opacity: 0,
      y: opts?.y ?? 24,
      duration: 0.7,
      stagger: opts?.stagger ?? 0.06,
      ease: 'power3.out',
      ...withWillChange(targets),
      scrollTrigger: { trigger: scope.current, start: 'top 80%' },
    });
  }, { scope, dependencies: [reduced] });

  return scope;
}
