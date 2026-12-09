import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { toFa } from '@/utils/digits';

type State = {
  id: string;
  from: number;
  to: number | 'now';
  title: string;
  essence: string;
  color: string;
};

type Pivot = {
  id: string;
  from: number;
  to: number;
  title: string;
  shortLabel: string;
  trigger: string;
  color: string;
};

const STATES: State[] = [
  {
    id: 'industry',
    from: 1865,
    to: 1967,
    title: 'صنعت',
    essence: 'کاغذ، لاستیک و کابل؛ یک شرکت صنعتی فنلاندی',
    color: '#D9B77E',
  },
  {
    id: 'electronics',
    from: 1967,
    to: 1992,
    title: 'الکترونیک',
    essence: 'کنگلومرا با تلویزیون، کابل، رادیو و شروع موبایل',
    color: '#5BD6A0',
  },
  {
    id: 'phones',
    from: 1992,
    to: 2014,
    title: 'گوشی',
    essence: 'تمرکز کامل بر مخابرات و تلفن همراه',
    color: '#9BD84E',
  },
  {
    id: 'network',
    from: 2016,
    to: 'now',
    title: 'شبکه',
    essence: 'زیرساخت 5G، فیبر نوری و تجهیزات شبکه',
    color: '#4F8BFF',
  },
];

const PIVOTS: Pivot[] = [
  {
    id: 'pivot-industry-electronics',
    from: 1967,
    to: 1979,
    title: 'پیوت ۱: صنعت → الکترونیک',
    shortLabel: 'پیوت ۱',
    trigger: 'ادغام رسمی ۱۹۶۷ و رشد بخش الکترونیک تا شکل‌گیری Mobira در ۱۹۷۹',
    color: '#FBBF24',
  },
  {
    id: 'pivot-electronics-mobile',
    from: 1979,
    to: 1992,
    title: 'پیوت ۲: الکترونیک → موبایل',
    shortLabel: 'پیوت ۲',
    trigger: 'سرمایه‌گذاری مشترک Mobira، GSM و تصمیم اولیلا برای تمرکز بر مخابرات',
    color: '#22C7EE',
  },
  {
    id: 'pivot-phones-network',
    from: 2013,
    to: 2016,
    title: 'پیوت ۳: گوشی → شبکه',
    shortLabel: 'پیوت ۳',
    trigger: 'انتقال بخش گوشی به مایکروسافت، باقی‌ماندن Nokia Corporation و مجوزدهی برند به HMD',
    color: '#F26D6D',
  },
];

const T0 = 1865;
const T1 = 2026;
const SPAN = T1 - T0;

const toRight = (year: number) => ((T1 - year) / SPAN) * 100;
const widthOf = (from: number, to: number) => ((to - from) / SPAN) * 100;

export function ThreePivotsInfographic() {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const bands = scope.current!.querySelectorAll<HTMLElement>('[data-band]');
    const pivots = scope.current!.querySelectorAll<HTMLElement>('[data-pivot-band]');
    const labels = scope.current!.querySelectorAll<HTMLElement>('[data-label]');
    const callouts = scope.current!.querySelectorAll<HTMLElement>('[data-pivot-callout]');

    if (reduced) {
      gsap.set([...bands, ...pivots], { scaleX: 1, opacity: 1, transformOrigin: 'right' });
      gsap.set([...labels, ...callouts], { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scope.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });

    gsap.set(bands, { scaleX: 0, transformOrigin: 'right' });
    gsap.set(pivots, { scaleX: 0, transformOrigin: 'right' });

    tl.to(bands, {
      scaleX: 1,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
    })
      .to(pivots, {
        scaleX: 1,
        opacity: 1,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
      }, '-=0.35')
      .from(labels, {
        opacity: 0,
        y: 8,
        stagger: 0.04,
        duration: 0.35,
        ease: 'power2.out',
      }, '-=0.25')
      .from(callouts, {
        opacity: 0,
        y: 12,
        stagger: 0.08,
        duration: 0.45,
        ease: 'power2.out',
      }, '-=0.25');
  }, { scope, dependencies: [reduced] });

  return (
    <div ref={scope} className="rounded-card border border-tn-line bg-tn-panel/70 p-6">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-extrabold">سه بار تغییر کسب‌وکار اصلی</h3>
        <span className="text-xs text-tn-muted-strong">
          ۴ حالت، ۳ پیوت؛ دلیل بقای ۱۶۰ ساله‌ی نوکیا
        </span>
      </div>

      <div
        className="relative h-28 overflow-hidden rounded-xl bg-tn-ink/40"
        aria-label="نوار زمانی کسب‌وکار اصلی نوکیا از ۱۸۶۵ تا امروز"
      >
        {STATES.map((state) => {
          const to = state.to === 'now' ? T1 : state.to;
          const right = toRight(to);
          const width = widthOf(state.from, to);

          return (
            <div
              key={state.id}
              data-band
              className="absolute top-0 flex h-full items-center justify-center rounded-xl"
              style={{
                right: `${right}%`,
                width: `${width}%`,
                background: `linear-gradient(to left, ${state.color}ee, ${state.color}aa)`,
              }}
            >
              <div className="px-2 text-center">
                <div className="text-xs font-black text-tn-ink">{state.title}</div>
              </div>
            </div>
          );
        })}

        {PIVOTS.map((pivot) => {
          const right = toRight(pivot.to);
          const width = widthOf(pivot.from, pivot.to);

          return (
            <div
              key={pivot.id}
              data-pivot-band
              className="absolute top-0 h-full opacity-90"
              style={{
                right: `${right}%`,
                width: `${width}%`,
                background: `repeating-linear-gradient(45deg, ${pivot.color} 0 4px, transparent 4px 8px)`,
                boxShadow: `0 0 0 1px ${pivot.color}99 inset`,
              }}
              title={`${pivot.title}: ${toFa(pivot.from)} تا ${toFa(pivot.to)}`}
              aria-label={`${pivot.title}، از ${toFa(pivot.from)} تا ${toFa(pivot.to)}`}
            />
          );
        })}
      </div>

      <div className="relative mt-3 h-7">
        {[1865, 1967, 1979, 1992, 2013, 2016, 2026].map((year) => (
          <span
            key={year}
            data-label
            className="latin absolute -translate-x-1/2 text-[11px] text-tn-muted-strong"
            style={{ right: `${toRight(year)}%` }}
          >
            {year === 2026 ? 'امروز' : toFa(year)}
          </span>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {PIVOTS.map((pivot) => (
          <div
            key={pivot.id}
            data-pivot-callout
            className="rounded-lg border-r-4 bg-tn-ink/40 p-4"
            style={{ borderColor: pivot.color }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-bold" style={{ color: pivot.color }}>
                {pivot.title}
              </h4>
              <span className="latin text-xs text-tn-muted-strong">
                {toFa(pivot.from)} تا {toFa(pivot.to)}
              </span>
            </div>
            <p className="mt-2 text-xs leading-6 text-tn-muted-strong">{pivot.trigger}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {STATES.map((state) => {
          const to = state.to === 'now' ? T1 : state.to;
          return (
            <div
              key={state.id}
              data-label
              className="rounded-lg border border-tn-line bg-tn-ink/40 p-4"
              style={{ borderTop: `3px solid ${state.color}` }}
            >
              <div className="latin text-[11px] text-tn-muted-strong">
                {toFa(state.from)} تا {state.to === 'now' ? 'امروز' : toFa(to)}
              </div>
              <h4 className="mt-1 font-bold" style={{ color: state.color }}>
                {state.title}
              </h4>
              <p className="mt-1 text-xs leading-6 text-tn-muted-strong">{state.essence}</p>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-xs leading-6 text-tn-muted-strong">
        یادداشت: عرض هر باند متناسب با طول زمانی همان دوره است. پیوت‌ها لحظه‌ای نیستند؛
        هر کدام بازه‌ای از تغییر جهت سازمانی‌اند، نه یک روز تقویمی.
      </p>
    </div>
  );
}
