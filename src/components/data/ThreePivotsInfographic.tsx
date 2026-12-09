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

/* هندسه‌ی چپ‌مبنا (زمان از چپ به راست): درصدِ شروع و عرض هر بازه روی محور */
const leftOf = (year: number) => ((year - T0) / SPAN) * 100;
const widthOf = (from: number, to: number) => ((to - from) / SPAN) * 100;

/* برچسب‌های محور سال: ۲۰۱۳ و ۲۰۱۶ آن‌قدر نزدیک‌اند که یکی می‌شوند */
const TICKS: { at: number; label: string; edge?: 'start' | 'end' }[] = [
  { at: 1865, label: toFa(1865), edge: 'start' },
  { at: 1967, label: toFa(1967) },
  { at: 1979, label: toFa(1979) },
  { at: 1992, label: toFa(1992) },
  { at: 2014.5, label: `${toFa(2013)}–${toFa(2016)}` },
  { at: 2026, label: 'امروز', edge: 'end' },
];

export function ThreePivotsInfographic() {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const bands = scope.current!.querySelectorAll<HTMLElement>('[data-band]');
    const pivots = scope.current!.querySelectorAll<HTMLElement>('[data-pivot-band]');
    const labels = scope.current!.querySelectorAll<HTMLElement>('[data-label]');
    const callouts = scope.current!.querySelectorAll<HTMLElement>('[data-pivot-callout]');

    if (reduced) {
      gsap.set([...bands, ...pivots], { scaleX: 1, opacity: 1 });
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

    gsap.set(bands, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(pivots, { scaleX: 0, transformOrigin: 'left center' });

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
        ساختار دو ردیفه (بدون SVG تا حاشورها در هیچ عرضی کش نیایند و به‌هم نریزند):
        - ردیف بالا: فقط حالت‌ها، هر کدام یک باندِ توپر با رنگ خودش؛
          بازه‌ی ۲۰۱۴ تا ۲۰۱۶ عمداً خالی است (پس‌زمینه‌ی ردیف دیده می‌شود).
        - ردیف پایین: مسیر جدا
...[truncated 4398 chars]