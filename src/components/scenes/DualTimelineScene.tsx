import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { toFa } from '@/utils/digits';

const NOKIA_EVENTS = [
  { year: 2007, label: 'اوج سهم بازار' },
  { year: 2008, label: 'سهم ۳۸٫۶٪' },
  { year: 2010, label: 'مدیرعامل جدید' },
  { year: 2011, label: 'مشارکت مایکروسافت' },
  { year: 2012, label: 'تعدیل ۱۰۰۰۰ نفر' },
  { year: 2013, label: 'فروش بخش گوشی' },
] as const;

const MARKET_EVENTS = [
  { year: 2007, label: 'معرفی آیفون' },
  { year: 2008, label: 'Android ۱.۰' },
  { year: 2010, label: 'آیفون ۴ — صفحه Retina' },
  { year: 2011, label: 'Android از iOS پیشی گرفت' },
  { year: 2012, label: 'سامسونگ رهبر شد' },
  { year: 2013, label: 'بازار لمسی ۸۰٪ کل بازار' },
] as const;

export function DualTimelineScene() {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const nokiaLine = scope.current!.querySelector<SVGLineElement>('#nokia-line');
    const marketLine = scope.current!.querySelector<SVGLineElement>('#market-line');
    const nokiaDots = scope.current!.querySelectorAll<SVGCircleElement>('[data-nokia-dot]');
    const marketDots = scope.current!.querySelectorAll<SVGCircleElement>('[data-market-dot]');
    const nokiaLabels = scope.current!.querySelectorAll<HTMLElement>('[data-nokia-label]');
    const marketLabels = scope.current!.querySelectorAll<HTMLElement>('[data-market-label]');

    if (reduced) {
      gsap.set([nokiaLine, marketLine], { strokeDashoffset: 0 });
      gsap.set([nokiaDots, marketDots], { opacity: 1, scale: 1 });
      gsap.set([nokiaLabels, marketLabels], { opacity: 1, y: 0 });
      return;
    }

    const st = {
      trigger: scope.current,
      start: 'top 60%',
      end: 'bottom 40%',
      scrub: 1,
    };

    // هر دو خط با اسکرول «کشیده» می‌شوند ولی خط نوکیا کندتر
    gsap.to(marketLine, { strokeDashoffset: 0, ease: 'none', scrollTrigger: st });
    gsap.to(nokiaLine,  { strokeDashoffset: 0, ease: 'power1.in', scrollTrigger: st });

    // نقاط رویداد یکی یکی ظاهر می‌شوند
    const count = NOKIA_EVENTS.length;
    nokiaDots.forEach((dot, i) => {
      gsap.from(dot, {
        opacity: 0, scale: 0,
        scrollTrigger: { trigger: scope.current, start: `top+=${(i / count) * 60}% 60%`, scrub: 0.5 },
      });
    });
    marketDots.forEach((dot, i) => {
      gsap.from(dot, {
        opacity: 0, scale: 0,
        scrollTrigger: { trigger: scope.current, start: `top+=${(i / count) * 60}% 60%`, scrub: 0.5 },
      });
    });

    // برچسب‌ها با fade می‌آیند
    gsap.from([...nokiaLabels, ...marketLabels], {
      opacity: 0, y: 10, stagger: 0.08, duration: 0.5,
      scrollTrigger: { trigger: scope.current, start: 'top 50%', toggleActions: 'play none none reverse' },
    });
  }, { scope, dependencies: [reduced] });

  const W = 600;
  const col = (i: number) => 60 + i * ((W - 60) / (NOKIA_EVENTS.length - 1));
  const NOKIA_Y = 80;
  const MARKET_Y = 220;
  const totalLen = W - 60;

  return (
    <div ref={scope} className="my-16 overflow-x-auto rounded-card border border-tn-line bg-tn-panel/40 p-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold">دو مسیر که از هم جدا شدند</h3>
        <p className="text-sm text-tn-muted mt-1">۲۰۰۷ تا ۲۰۱۳ — نوکیا در برابر بازار تلفن هوشمند</p>
      </div>

      <div className="relative min-w-[480px]">
        {/* برچسب‌های خط */}
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-[#F26D6D] font-bold">نوکیا</span>
          <span className="text-tn-cyan font-bold">بازار</span>
        </div>

        <svg viewBox={`0 0 ${W} 300`} className="w-full">
          {/* محور سال‌ها */}
          {NOKIA_EVENTS.map((ev, i) => (
            <g key={i}>
              <line x1={col(i)} y1="260" x2={col(i)} y2="265"
                    stroke="var(--color-tn-line)" strokeWidth="1" />
              <text x={col(i)} y="278" textAnchor="middle"
                    className="text-[10px]" fill="var(--color-tn-muted)" fontSize="10">
                {toFa(ev.year)}
              </text>
            </g>
          ))}

          {/* خط نوکیا — رنگ قرمز، کند */}
          <line
            id="nokia-line"
            x1={col(0)} y1={NOKIA_Y} x2={col(NOKIA_EVENTS.length - 1)} y2={NOKIA_Y}
            stroke="#F26D6D" strokeWidth="3" strokeLinecap="round"
            strokeDasharray={totalLen} strokeDashoffset={totalLen}
          />

          {/* خط بازار — رنگ فیروزه، تند */}
          <line
            id="market-line"
            x1={col(0)} y1={MARKET_Y} x2={col(MARKET_EVENTS.length - 1)} y2={MARKET_Y}
            stroke="#22C7EE" strokeWidth="3" strokeLinecap="round"
            strokeDasharray={totalLen} strokeDashoffset={totalLen}
          />

          {/* رویدادهای نوکیا */}
          {NOKIA_EVENTS.map((_ev, i) => (
            <circle key={i} data-nokia-dot
              cx={col(i)} cy={NOKIA_Y} r="6"
              fill="#F26D6D" opacity="0"
            />
          ))}

          {/* رویدادهای بازار */}
          {MARKET_EVENTS.map((_ev, i) => (
            <circle key={i} data-market-dot
              cx={col(i)} cy={MARKET_Y} r="6"
              fill="#22C7EE" opacity="0"
            />
          ))}
        </svg>

        {/* برچسب‌های نوکیا */}
        <div className="absolute top-6 left-0 right-0">
          <div className="relative h-8">
            {NOKIA_EVENTS.map((ev, i) => (
              <span
                key={i}
                data-nokia-label
                className="absolute text-[10px] text-[#F26D6D] font-medium"
                style={{ left: `${(col(i) / W) * 100}%`, transform: 'translateX(-50%)' }}
              >
                {ev.label}
              </span>
            ))}
          </div>
        </div>

        {/* برچسب‌های بازار */}
        <div className="absolute left-0 right-0" style={{ top: '52%' }}>
          <div className="relative h-8">
            {MARKET_EVENTS.map((ev, i) => (
              <span
                key={i}
                data-market-label
                className="absolute text-[10px] text-tn-cyan font-medium"
                style={{ left: `${(col(i) / W) * 100}%`, transform: 'translateX(-50%)' }}
              >
                {ev.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
