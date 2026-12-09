import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';

// سه موج سینوسی از نقطه‌ی مرکزی به بیرون می‌روند
const WAVES = [
  {
    id: 'w1',
    d: 'M160,160 C180,120 200,100 220,160 C240,220 260,200 280,160',
    delay: 0,
    opacity: 0.9,
  },
  {
    id: 'w2',
    d: 'M160,160 C200,80 240,60 280,160 C320,260 360,240 400,160',
    delay: 0.1,
    opacity: 0.6,
  },
  {
    id: 'w3',
    d: 'M160,160 C220,40 280,20 340,160 C400,300 460,280 520,160',
    delay: 0.2,
    opacity: 0.3,
  },
  // طرف چپ — موج معکوس
  {
    id: 'w4',
    d: 'M160,160 C140,120 120,100 100,160 C80,220 60,200 40,160',
    delay: 0,
    opacity: 0.9,
  },
  {
    id: 'w5',
    d: 'M160,160 C120,80 80,60 40,160 C0,260 -40,240 -80,160',
    delay: 0.1,
    opacity: 0.6,
  },
  {
    id: 'w6',
    d: 'M160,160 C100,40 40,20 -20,160 C-80,300 -140,280 -200,160',
    delay: 0.2,
    opacity: 0.3,
  },
] as const;

export function SignalScene() {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const paths = scope.current!.querySelectorAll<SVGPathElement>('[data-wave]');

    if (reduced) {
      gsap.set(paths, { drawSVG: '0% 100%', opacity: 1 });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scope.current,
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 0.6,
      },
    });

    // همه موج‌ها از وسط (50%) شروع می‌کنند و به بیرون می‌روند
    gsap.set(paths, { drawSVG: '50% 50%', opacity: 0 });

    tl.to(paths, {
      drawSVG: '0% 100%',
      opacity: (i) => WAVES[i]?.opacity ?? 0.5,
      duration: 1.2,
      stagger: 0.08,
      ease: 'power2.out',
    });

    // پالس تکرارشونده — فقط وقتی در viewport است
    tl.to(paths, {
      opacity: 0.15,
      duration: 0.6,
      stagger: { amount: 0.3, from: 'center' },
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }, { scope, dependencies: [reduced] });

  return (
    <div ref={scope}
         className="relative my-16 flex min-h-[60vh] items-center justify-center overflow-hidden rounded-card border border-tn-line bg-tn-panel/40">

      {/* SVG موج‌ها */}
      <svg viewBox="-200 80 720 160" aria-hidden
           className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="wave-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="transparent" />
            <stop offset="0.3" stopColor="#22C7EE" />
            <stop offset="0.5" stopColor="#22C7EE" />
            <stop offset="0.7" stopColor="#22C7EE" />
            <stop offset="1" stopColor="transparent" />
          </linearGradient>
        </defs>

        {WAVES.map((w) => (
          <path
            key={w.id}
            data-wave
            d={w.d}
            fill="none"
            stroke="url(#wave-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}

        {/* نقطه‌ی مبدأ — آنتن */}
        <circle cx="160" cy="160" r="6" fill="#22C7EE" opacity="0.9" />
        <line x1="160" y1="100" x2="160" y2="160" stroke="#22C7EE" strokeWidth="2" opacity="0.6" />
        <line x1="148" y1="112" x2="160" y2="100" stroke="#22C7EE" strokeWidth="1.5" opacity="0.6" />
        <line x1="172" y1="112" x2="160" y2="100" stroke="#22C7EE" strokeWidth="1.5" opacity="0.6" />
      </svg>

      {/* متن روایی */}
      <div className="relative z-10 text-center">
        <div className="latin text-sm text-tn-muted">1991-07-01</div>
        <h3 className="mt-2 text-3xl font-extrabold">اولین تماس GSM جهان</h3>
        <p className="mt-2 max-w-xs text-tn-muted text-sm">
          هری هولکری، نخست‌وزیر فنلاند، با تجهیزات نوکیا زنگ زد.
        </p>
      </div>
    </div>
  );
}
