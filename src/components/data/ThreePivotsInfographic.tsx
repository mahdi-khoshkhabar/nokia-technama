import { useId, useRef } from 'react';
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

/* مختصات SVG نوار (viewBox ‏۰ تا ۱۰۰۰) — هم‌ارز هندسه‌ی درصدی بالا */
const X = (year: number) => ((year - T0) / SPAN) * 1000;
const W = (from: number, to: number) => ((to - from) / SPAN) * 1000;
const STRIP_H = 112;

export function ThreePivotsInfographic() {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();
  /* شناسه‌ی یکتا برای pattern/clipPath ها تا با SVGهای دیگر صفحه تداخل نکنند */
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  useGSAP(() => {
    const bands = scope.current!.querySelectorAll<SVGGElement>('[data-band]');
    const pivots = scope.current!.querySelectorAll<SVGGElement>('[data-pivot-band]');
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

      {/*
        نوار زمانی به‌صورت یک SVG واحد:
        - هر پیوت pattern یکتای خودش را دارد (patternUnits=userSpaceOnUse)
        - لایه‌ی هاشور هر پیوت داخل clipPath همان باند بریده می‌شود،
          پس هاشور هیچ‌وقت از باند خودش بیرون نمی‌زند؛ حتی باند باریک ۲۰۱۳–۱۶
        - عنوان حالت‌ها لایه‌ی HTML جدا و روی هاشورهاست تا خطی رویشان نیفتد
        بازه‌ی ۲۰۱۴ تا ۲۰۱۶ عمداً بدون حالت است (پس‌زمینه‌ی نوار دیده می‌شود)
        و فقط هاشور پیوت ۳ رویش قرار می‌گیرد.
      */}
      <div className="relative overflow-hidden rounded-xl bg-tn-ink/40">
        <svg
          viewBox={`0 0 1000 ${STRIP_H}`}
          preserveAspectRatio="none"
          className="block h-28 w-full"
          role="img"
          aria-label="نوار زمانی کسب‌وکار اصلی نوکیا از ۱۸۶۵ تا امروز"
        >
          <defs>
            <linearGradient id={`pivot-shade-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.20" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            {PIVOTS.map((pivot) => (
              <pattern
                key={pivot.id}
                id={`hatch-${uid}-${pivot.id}`}
                patternUnits="userSpaceOnUse"
                width="9"
                height="9"
                patternTransform="rotate(45)"
              >
                <rect width="4" height="9" fill={pivot.color} />
              </pattern>
            ))}
            {PIVOTS.map((pivot) => (
              <clipPath key={pivot.id} id={`clip-${uid}-${pivot.id}`}>
                <rect x={X(pivot.from)} y="0" width={W(pivot.from, pivot.to)} height={STRIP_H} />
              </clipPath>
            ))}
          </defs>

          {STATES.map((state) => {
            const to = state.to === 'now' ? T1 : state.to;
            return (
              <g key={state.id} data-band>
                <rect
                  x={X(state.from)}
                  y="0"
                  width={W(state.from, to)}
                  height={STRIP_H}
                  fill={state.color}
                  fillOpacity="0.9"
                />
                <rect
                  x={X(state.from)}
                  y="0"
                  width={W(state.from, to)}
                  height={STRIP_H}
                  fill={`url(#pivot-shade-${uid})`}
                />
              </g>
            );
          })}

          {PIVOTS.map((pivot) => (
            <g key={pivot.id} data-pivot-band opacity="0.95">
              <rect
                x={X(pivot.from)}
                y="0"
                width={W(pivot.from, pivot.to)}
                height={STRIP_H}
                fill={pivot.color}
                fillOpacity="0.16"
              />
              <g clipPath={`url(#clip-${uid}-${pivot.id})`}>
                <rect
                  x={X(pivot.from)}
                  y="0"
                  width={W(pivot.from, pivot.to)}
                  height={STRIP_H}
                  fill={`url(#hatch-${uid}-${pivot.id})`}
                />
              </g>
              <rect
                x={X(pivot.from)}
                y="0"
                width={W(pivot.from, pivot.to)}
                height={STRIP_H}
                fill="none"
                stroke={pivot.color}
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </svg>

        {STATES.map((state) => {
          const to = state.to === 'now' ? T1 : state.to;
          return (
            <div
              key={state.id}
              className="pointer-events-none absolute top-0 flex h-full items-center justify-center overflow-hidden"
              style={{ right: `${toRight(to)}%`, width: `${widthOf(state.from, to)}%` }}
            >
              <span className="truncate px-1 text-xs font-black text-tn-ink">{state.title}</span>
            </div>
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
