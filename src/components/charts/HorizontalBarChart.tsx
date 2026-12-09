import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import type { MetricSeries } from '@/data/types';
import { formatValue, UNIT_COLOR } from '@/utils/units';

export function HorizontalBarChart({ series }: { series: MetricSeries }) {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();
  const vmax = Math.max(...series.points.map((p) => p.value));

  useGSAP(() => {
    const bars = scope.current!.querySelectorAll<HTMLElement>('[data-bar]');
    const vals = scope.current!.querySelectorAll<HTMLElement>('[data-bar-val]');

    if (reduced) {
      gsap.set(bars, { scaleX: 1, transformOrigin: 'right' });
      vals.forEach((el, i) => {
        const p = series.points[i];
        el.textContent = formatValue(p.value, p.unit);
      });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: { trigger: scope.current, start: 'top 80%', toggleActions: 'play none none reverse' },
    });

    gsap.set(bars, { scaleX: 0, transformOrigin: 'right' });
    tl.to(bars, {
      scaleX: 1,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
    });

    // شمارنده‌ی هر میله
    series.points.forEach((p, i) => {
      const obj = { v: 0 };
      tl.to(obj, {
        v: p.value,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          const el = vals[i]; if (el) el.textContent = formatValue(obj.v, p.unit);
        },
      }, `<0.1`);
    });
  }, { scope, dependencies: [reduced, series.id] });

  return (
    <div ref={scope} className="space-y-3">
      {series.points.map((p, i) => {
        const w = (p.value / vmax) * 100;
        const color = UNIT_COLOR[p.unit];
        return (
          <div key={i} className="grid grid-cols-[1fr_auto] items-center gap-3">
            <div>
              <div className="mb-1 flex items-baseline justify-between">
                <span className="text-sm text-tn-text">{p.label}</span>
                <span data-bar-val className="latin text-sm font-bold" style={{ color }}>
                  {formatValue(0, p.unit)}
                </span>
              </div>
              <div className="h-3 rounded-pill bg-tn-ink/60">
                <div
                  data-bar
                  className="h-full rounded-pill"
                  style={{
                    width: `${w}%`,
                    background: `linear-gradient(to left, ${color}, ${color}80)`,
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
