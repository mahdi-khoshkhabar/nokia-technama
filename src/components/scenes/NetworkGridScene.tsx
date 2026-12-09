import { useRef, useMemo } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { useScrollBudget } from '@/hooks/useScrollBudget';

const GAP_X = 72;
const GAP_Y = 72;
const PAD_X = 36;
const PAD_Y = 36;

function dot(col: number, row: number) {
  return { x: PAD_X + col * GAP_X, y: PAD_Y + row * GAP_Y };
}

export function NetworkGridScene() {
  const scope = useRef<SVGSVGElement>(null);
  const { reduced } = useMotion();
  // ۴×۴ روی موبایل یعنی ۱۶ المان به‌جای ۴۰
  const { gridCols: COLS, gridRows: ROWS, staggerAmount } = useScrollBudget();

  const dots = useMemo(() =>
    Array.from({ length: ROWS }, (_, r) =>
      Array.from({ length: COLS }, (_, c) => dot(c, r))).flat(),
  [COLS, ROWS]);

  // اتصالات افقی و عمودی بین نقاط
  const connections = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const p = dot(c, r);
        if (c + 1 < COLS) {
          const n = dot(c + 1, r);
          lines.push({ x1: p.x, y1: p.y, x2: n.x, y2: n.y });
        }
        if (r + 1 < ROWS) {
          const n = dot(c, r + 1);
          lines.push({ x1: p.x, y1: p.y, x2: n.x, y2: n.y });
        }
      }
    }
    return lines;
  }, [COLS, ROWS]);

  const W = PAD_X * 2 + (COLS - 1) * GAP_X;
  const H = PAD_Y * 2 + (ROWS - 1) * GAP_Y;

  useGSAP(() => {
    const svg = scope.current!;
    const circles = svg.querySelectorAll<SVGCircleElement>('[data-dot]');
    const antennaLines = svg.querySelectorAll<SVGLineElement>('[data-antenna]');
    const connLines = svg.querySelectorAll<SVGLineElement>('[data-conn]');

    if (reduced) {
      gsap.set(circles, { opacity: 0 });
      gsap.set(antennaLines, { opacity: 1, drawSVG: '0% 100%' });
      gsap.set(connLines, { opacity: 0.25, drawSVG: '0% 100%' });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: svg,
        start: 'top 65%',
        end: 'bottom 35%',
        scrub: 0.8,
      },
    });

    // ۱) اتصالات از ابتدا رسم می‌شوند
    tl.from(connLines, {
      drawSVG: '50% 50%',
      opacity: 0,
      duration: 1.5,
      stagger: { amount: staggerAmount, from: 'center' },
      ease: 'none',
    });

    // ۲) نقطه‌ها با موج از مرکز ظاهر می‌شوند
    tl.from(circles, {
      opacity: 0,
      scale: 0,
      transformOrigin: 'center',
      duration: 0.4,
      stagger: { amount: staggerAmount * 0.8, from: 'center' },
      ease: 'back.out(2)',
    }, '<0.5');

    // ۳) نقطه‌ها ناپدید می‌شوند و آنتن‌ها ظاهر می‌شوند
    tl.to(circles, {
      opacity: 0,
      scale: 0.3,
      duration: 0.5,
      stagger: { amount: staggerAmount * 0.6, from: 'random' },
    });

    tl.from(antennaLines, {
      drawSVG: '50% 50%',
      opacity: 0,
      duration: 0.6,
      stagger: { amount: staggerAmount, from: 'random' },
      ease: 'power2.out',
    }, '<0.2');

    // ۴) پالس تکرارشونده روی اتصالات
    tl.to(connLines, {
      opacity: 0.5,
      duration: 0.8,
      stagger: { amount: staggerAmount, from: 'random', repeat: -1, yoyo: true },
      ease: 'sine.inOut',
    });
  }, { scope, dependencies: [reduced, staggerAmount] });

  return (
    <div className="my-16 overflow-x-auto rounded-card border border-tn-line bg-tn-panel/30 p-4">
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold">نوکیای امروز — شبکه‌ای جهانی</h3>
        <p className="text-sm text-tn-muted mt-1">از گوشی به زیرساخت ۵G و ۶G</p>
      </div>

      <svg
        ref={scope}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-2xl mx-auto"
        aria-hidden
      >
        <defs>
          <linearGradient id="conn-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4F8BFF" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#4F8BFF" stopOpacity="0.5" />
            <stop offset="1" stopColor="#4F8BFF" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* خطوط اتصال */}
        {connections.map((c, i) => (
          <line
            key={i}
            data-conn
            x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
            stroke="url(#conn-grad)"
            strokeWidth="1.5"
          />
        ))}

        {/* نقطه‌های اولیه */}
        {dots.map((d, i) => (
          <circle
            key={i}
            data-dot
            cx={d.x} cy={d.y} r="4"
            fill="#4F8BFF"
            opacity="0"
          />
        ))}

        {/*
          آنتن‌ها — هر آنتن سه line:
          - تیره‌ی عمودی
          - بازوی چپ
          - بازوی راست
          DrawSVG هر line را جداگانه رسم می‌کند.
        */}
        {dots.map((d, i) => (
          <g key={i}>
            <line data-antenna
              x1={d.x} y1={d.y}
              x2={d.x} y2={d.y - 14}
              stroke="#4F8BFF" strokeWidth="2" strokeLinecap="round"
              opacity="0"
            />
            <line data-antenna
              x1={d.x - 7} y1={d.y - 8}
              x2={d.x} y2={d.y - 14}
              stroke="#4F8BFF" strokeWidth="1.5" strokeLinecap="round"
              opacity="0"
            />
            <line data-antenna
              x1={d.x + 7} y1={d.y - 8}
              x2={d.x} y2={d.y - 14}
              stroke="#4F8BFF" strokeWidth="1.5" strokeLinecap="round"
              opacity="0"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
