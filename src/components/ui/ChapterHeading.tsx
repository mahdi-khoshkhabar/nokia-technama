import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { toFa } from '@/utils/digits';

export function ChapterHeading({ year, title }: { year: number | string; title: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const rule = scope.current!.querySelector('.chapter-rule');
    if (reduced) { gsap.set(rule, { scaleX: 1 }); return; }
    gsap.fromTo(rule, { scaleX: 0 }, {
      scaleX: 1, transformOrigin: 'center', duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: scope.current, start: 'top 85%' },
    });
  }, { scope, dependencies: [reduced] });

  return (
    <div ref={scope} className="mb-6">
      <div className="chapter-rule mb-4" />
      <div className="latin text-tn-muted text-sm mb-1">{toFa(year)}</div>
      <h1 className="text-4xl md:text-5xl font-extrabold">{title}</h1>
    </div>
  );
}
