import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import type { MetricSeries } from '@/data/types';
import { formatValue } from '@/utils/units';
import { toFa } from '@/utils/digits';

export function SlopeChart({ series }: { series: MetricSeries }) {
  const scope = useRef<SVGSVGElement>(null);
  const { reduced } = useMotion();
  const [a, b] = series.points;
  if (!a || !b) return null;

  const W = 560, H = 260;
  const padX = 60, padT = 30, padB = 50;
  const innerH = H - padT - padB;

  // محدوده‌ی عددی: درصد از ۰ تا ۱۰۰؛ بقیه با bump بالا
  const isPct = a.unit === 'percent';
  const vmax = isPct ? 100 : Math.max(a.value, b.value) * 1.15;
  const vmin = 0;
  const y = (v: number) => padT + innerH - ((v - vmin) / (vmax - vmin)) * innerH;

  const xA = padX, xB = W - padX;
  const yA = y(a.value), yB = y(b.value);
  const delta = b.value - a.value;
  const deltaPct = a.value !== 0 ? ((delta / a.value) * 100) : 0;

  useGSAP(() => {
    const line = scope.current!.querySelector<SVGLineElement>('#slope-line');
    const dotA = scope.current!.querySelector<SVGCircleElement>('#slope-a');
    const dotB = scope.current!.querySelector<SVGCircleElement>('#slope-b');
    const labels = scope.current!.querySelectorAll('[data-slope-label]');
    const valCounter = scope.current!.querySelector<HTMLElement>('[data-slope-delta]');

    if (reduced) {
      gsap.set([dotA, dotB], { scale: 1, opacity: 1, transformOrigin: 'center' });
      if (line) {
        const len = line.getTotalLength?.() ?? 0;
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: 0 });
      }
      gsap.set(labels, { opacity: 1, y: 0 });
      if (valCounter) valCounter.textContent = fmtDelta(deltaPct);
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: { trigger: scope.current, start: 'top 80%', toggleActions: 'play none none reverse' },
    });

    tl.from(dotA, { scale: 0, opacity: 0, duration: 0.4, transformOrigin: 'center', ease: 'back.out(2)' });

    if (line) {
      const len = line.getTotalLength?.() ?? 0;
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      tl.to(line, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out' });
    }

    tl.from(dotB, { scale: 0, opacity: 0, duration: 0.4, transformOrigin: 'center', ease: 'back.out(2)' }, '-=0.3')
      .from(labels, { opacity: 0, y: 8, stagger: 0.08, duration: 0.4 }, '-=0.2');

    const d = { v: 0 };
    tl.to(d, {
      v: deltaPct,
      duration: 0.8,
      ease: 'power2.out',
      onUpdate: () => { if (valCounter) valCounter.textContent = fmtDelta(d.v); },
    }, '-=0.3');
  }, { scope, dependencies: [reduced, series.id] });

  const rising = delta >= 0;
  const accent = rising ? 'var(--color-conf-high)' : 'var(--color-conf-low)';

  return (
    <div>
      <svg ref={scope} viewBox={`0 0 ${W} ${H}`} className="w-full">
        {/* محور افقی گنگ */}
        <line x1={padX} y1={H - padB} x2={W - padX} y2={H - padB}
              stroke="var(--color-tn-line)" strokeWidth="1" />

        {/* خط شیب */}
        <line id="slope-line"
          x1={xA} y1={yA} x2={xB} y2={yB}
          stroke={accent} strokeWidth="3" strokeLinecap="round"
        />

        {/* نقاط */}
        <circle id="slope-a" cx={xA} cy={yA} r="8" fill={accent} />
        <circle id="slope-b" cx={xB} cy={yB} r="8" fill={accent} />

        {/* عدد نقطه A */}
        <text data-slope-label x={xA} y={yA - 18} textAnchor="middle" fontSize="20"
              fontWeight="800" fill="var(--color-tn-text)">
          {formatValue(a.value, a.unit)}
        </text>

        {/* عدد نقطه B */}
        <text data-slope-label x={xB} y={yB - 18} textAnchor="middle" fontSize="28"
              fontWeight="900" fill={accent}>
          {formatValue(b.value, b.unit)}
        </text>

        {/* سال A و B */}
        <text data-slope-label x={xA} y={H - padB + 22} textAnchor="middle"
              fontSize="13" fill="var(--color-tn-muted)" className="latin">
          {toFa(a.year)}
        </text>
        <text data-slope-label x={xB} y={H - padB + 22} textAnchor="middle"
              fontSize="13" fill="var(--color-tn-muted)" className="latin">
          {toFa(b.year)}
        </text>

        {/* برچسب نقطه A اگر هست */}
        {a.label && (
          <text data-slope-label x={xA} y={H - padB + 38} textAnchor="middle"
                fontSize="11" fill="var(--color-tn-muted)">
            {a.label}
          </text>
        )}
      </svg>

      {/* شمارنده درصد تغییر */}
      <div className="mt-2 flex items-center justify-center gap-2 text-sm text-tn-muted">
        <span>تغییر در این بازه:</span>
        <span data-slope-delta className="latin text-base font-bold" style={{ color: accent }}>
          {fmtDelta(0)}
        </span>
      </div>
    </div>
  );
}

function fmtDelta(pct: number) {
  const sign = pct >= 0 ? '+' : '−';
  const abs = Math.abs(pct);
  const txt = abs >= 100 ? abs.toFixed(0) : abs.toFixed(1);
  return `${sign}${toFa(txt)}٪`;
}
