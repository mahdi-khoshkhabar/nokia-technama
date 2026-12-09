import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { useScrollBudget } from '@/hooks/useScrollBudget';
import { MorphShapes } from './MorphShapes';
import { Button } from '@/components/ui/Button';

const STAGES = [
  { id: 'paper',   year: '۱۸۶۵', label: 'کاغذ',    desc: 'یک کارخانه کنار رودخانه‌ی Nokia' },
  { id: 'rubber',  year: '۱۸۹۸', label: 'لاستیک',  desc: 'Finnish Rubber Works — صنعت دوم' },
  { id: 'cable',   year: '۱۹۱۲', label: 'کابل',    desc: 'سومین ستون: Finnish Cable Works' },
  { id: 'signal',  year: '۱۹۹۱', label: 'سیگنال',  desc: 'اولین تماس GSM جهان' },
  { id: 'phone',   year: '۲۰۰۰', label: 'گوشی',    desc: 'بزرگ‌ترین فروشنده‌ی تلفن همراه' },
  { id: 'network', year: '۲۰۲۵', label: 'شبکه',    desc: 'ستون فقرات ۵G جهان' },
] as const;

export function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();
  const budget = useScrollBudget();

  useGSAP(() => {
    const root = wrapper.current!;
    const shape    = root.querySelector<SVGPathElement>('#hero-shape');
    const yearEl   = root.querySelector<HTMLElement>('.hero-year');
    const labelEl  = root.querySelector<HTMLElement>('.hero-label');
    const descEl   = root.querySelector<HTMLElement>('.hero-desc');

    if (reduced) {
      // حالت کم‌حرکت: مستقیم به آخرین مرحله
      gsap.set(shape, { morphSVG: '#shape-network' });
      if (yearEl)  yearEl.textContent  = STAGES[5].year;
      if (labelEl) labelEl.textContent = STAGES[5].label;
      if (descEl)  descEl.textContent  = STAGES[5].desc;
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: budget.heroEnd,
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
      },
    });

    // هر مرحله یک بخش از تایم‌لاین است
    STAGES.forEach((stage, i) => {
      if (i === 0) {
        // مرحله اول بدون morph، فقط ورود
        tl.from(shape, { opacity: 0, scale: 0.6, duration: 0.5 }, 0);
        return;
      }

      // morph شکل
      tl.to(shape, {
        morphSVG: `#shape-${stage.id}`,
        fill: `var(--era-accent)`,
        duration: 1,
        ease: 'power2.inOut',
      });

      // متن با fade
      tl.to([yearEl, labelEl, descEl], {
        opacity: 0,
        y: -12,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          if (yearEl)  yearEl.textContent  = stage.year;
          if (labelEl) labelEl.textContent = stage.label;
          if (descEl)  descEl.textContent  = stage.desc;
        },
      }, '<0.3');

      tl.to([yearEl, labelEl, descEl], {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power2.out',
      });

      // مکث کوتاه بین مراحل
      tl.to({}, { duration: 0.4 });
    });
  }, { scope: wrapper, dependencies: [reduced, budget.heroEnd] });

  return (
    <div ref={wrapper} className="relative h-screen overflow-hidden">
      <MorphShapes />

      {/* پس‌زمینه گرید نقطه‌ای — از CSS body */}
      <div className="absolute inset-0 opacity-40"
           style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, var(--era-accent) 0%, transparent 70%)' }} />

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 text-center">
        {/* SVG متحرک */}
        <svg
          viewBox="0 0 320 320"
          aria-hidden
          className="w-48 md:w-64 drop-shadow-[0_0_40px_var(--era-accent)]"
          style={{ filter: 'drop-shadow(0 0 32px var(--era-accent))' }}
        >
          <path
            id="hero-shape"
            d="M80,20 L220,20 L240,40 L240,280 L80,280 Z M220,20 L220,40 L240,40 Z"
            fill="var(--era-accent)"
            fillOpacity="0.9"
          />
        </svg>

        {/* متن مرحله */}
        <div>
          <div className="latin hero-year text-7xl font-black opacity-20 leading-none"
               style={{ color: 'var(--era-accent)' }}>
            {STAGES[0].year}
          </div>
          <div className="hero-label mt-2 text-5xl font-extrabold">{STAGES[0].label}</div>
          <div className="hero-desc mt-2 text-lg text-tn-muted">{STAGES[0].desc}</div>
        </div>

        {/* عنوان اصلی و CTA فقط قبل از شروع اسکرول */}
        <div className="mt-4">
          <h1 className="text-3xl font-black md:text-5xl">نوکیا: از کاغذ تا شبکه</h1>
          <p className="mt-3 text-tn-muted max-w-md mx-auto">
            اسکرول کنید و ۱۶۰ سال تاریخ را ببینید.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button to="/chapter/paper">شروع سفر</Button>
            <Button to="/watch" variant="watch">تماشای مستند</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
