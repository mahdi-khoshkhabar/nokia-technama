import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import type { MetricSeries } from '@/data/types';
import { formatValue, UNIT_LABEL, UNIT_COLOR } from '@/utils/units';

export function StatCards({ series }: { series: MetricSeries }) {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const cards = scope.current!.querySelectorAll<HTMLElement>('[data-stat]');
    const vals  = scope.current!.querySelectorAll<HTMLElement>('[data-stat-val]');

    if (reduced) {
      gsap.set(cards, { opacity: 1, y: 0 });
      vals.forEach((el, i) => {
        const p = series.points[i]; el.textContent = formatValue(p.value, p.unit);
      });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: { trigger: scope.current, start: 'top 80%', toggleActions: 'play none none reverse' },
    });

    tl.from(cards, { opacity: 0, y: 24, stagger: 0.1, duration: 0.6, ease: 'power3.out' });

    series.points.forEach((p, i) => {
      const obj = { v: 0 };
      tl.to(obj, {
        v: p.value,
        duration: 0.9,
        ease: 'power2.out',
        onUpdate: () => {
          const el = vals[i]; if (el) el.textContent = formatValue(obj.v, p.unit);
        },
      }, `<0.05`);
    });
  }, { scope, dependencies: [reduced, series.id] });

  return (
    <div ref={scope} className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
      {series.points.map((p, i) => {
        const c = UNIT_COLOR[p.unit];
        return (
          <div key={i} data-stat
            className="rounded-card border border-tn-line bg-tn-ink/40 p-5 text-center"
            style={{ borderTop: `3px solid ${c}` }}>
            <div className="text-xs text-tn-muted">{p.label}</div>
            <div data-stat-val className="latin mt-2 text-3xl font-black" style={{ color: c }}>
              {formatValue(0, p.unit)}
            </div>
            <div className="mt-1 text-[11px] text-tn-muted">{UNIT_LABEL[p.unit]}</div>
          </div>
        );
      })}
    </div>
  );
}
