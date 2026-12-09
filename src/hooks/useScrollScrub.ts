import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { registerPinnedScene, unregisterPinnedScene } from '@/lib/sceneRegistry';

type Build = (ctx: {
  root: HTMLElement;
  tl: gsap.core.Timeline;
  reduced: boolean;
}) => void;

/**
 * یک صحنه‌ی pin‌شده که با اسکرول scrub می‌شود.
 * در حالت کم‌حرکت: بدون pin، تایم‌لاین مستقیم به progress=1 می‌رود.
 */
export function useScrollScrub<T extends HTMLElement = HTMLDivElement>(build: Build, opts?: {
  end?: string;      // طول صحنه، پیش‌فرض یک‌ونیم صفحه
}) {
  const scope = useRef<T>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const root = scope.current!;

    if (reduced) {
      const tl = gsap.timeline({ paused: true });
      build({ root, tl, reduced: true });
      tl.progress(1); // پرش به حالت نهایی
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: opts?.end ?? '+=150%',
        scrub: 0.6,
        pin: true,
        anticipatePin: 1,
        onRefreshInit: (self) => registerPinnedScene(self),
        onKill: (self) => unregisterPinnedScene(self),
      },
    });
    build({ root, tl, reduced: false });
  }, { scope, dependencies: [reduced] });

  return scope;
}
