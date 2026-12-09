import type { CSSProperties } from 'react';
import { useMotion } from '@/providers/MotionProvider';
import { Button } from '@/components/ui/Button';

const STAGES = [
  { id: 'paper',   year: '۱۸۶۵', label: 'کاغذ',    desc: 'یک کارخانه کنار رودخانه‌ی Nokia' },
  { id: 'rubber',  year: '۱۸۹۸', label: 'لاستیک',  desc: 'Finnish Rubber Works — صنعت دوم' },
  { id: 'cable',   year: '۱۹۱۲', label: 'کابل',    desc: 'سومین ستون: Finnish Cable Works' },
  { id: 'signal',  year: '۱۹۹۱', label: 'سیگنال',  desc: 'اولین تماس GSM جهان' },
  { id: 'phone',   year: '۲۰۰۰', label: 'گوشی',    desc: 'بزرگ‌ترین فروشنده‌ی تلفن همراه' },
  { id: 'network', year: '۲۰۲۵', label: 'شبکه',    desc: 'ستون فقرات ۵G جهان' },
] as const;

type StageId = (typeof STAGES)[number]['id'];

/**
 * آیکن‌های مینیمال هر مرحله — فقط خط (stroke) با هندسه‌ی ساده،
 * بدون fill و بدون ساب‌پث‌های تو در تو؛ جایگزین شکل‌های morph قبلی.
 */
function StageIcon({ id }: { id: StageId }) {
  const common = {
    fill: 'none',
    stroke: 'var(--era-accent)',
    strokeWidth: 5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden
      className="w-48 md:w-64 drop-shadow-[0_0_40px_var(--era-accent)]"
      style={{ filter: 'drop-shadow(0 0 32px var(--era-accent))' }}
    >
      {id === 'paper' && (
        <g {...common}>
          {/* برگه با گوشه‌ی تاخورده */}
          <path d="M38 20 H73 L84 31 V100 H38 Z" />
          <path d="M73 20 V31 H84" />
        </g>
      )}
      {id === 'rubber' && (
        <g {...common}>
          {/* تایر: دو دایره‌ی هم‌مرکز */}
          <circle cx="60" cy="60" r="34" />
          <circle cx="60" cy="60" r="17" />
        </g>
      )}
      {id === 'cable' && (
        <g {...common}>
          {/* مقطع کابل: سه دایره‌ی هم‌مرکز */}
          <circle cx="60" cy="60" r="34" />
          <circle cx="60" cy="60" r="21" />
          <circle cx="60" cy="60" r="8" />
        </g>
      )}
      {id === 'signal' && (
        <g {...common}>
          {/* موج رادیویی: یک نقطه و سه کمان */}
          <circle cx="40" cy="80" r="4.5" fill="var(--era-accent)" stroke="none" />
          <path d="M40 62 A18 18 0 0 1 58 80" />
          <path d="M40 48 A32 32 0 0 1 72 80" />
          <path d="M40 34 A46 46 0 0 1 86 80" />
        </g>
      )}
      {id === 'phone' && (
        <g {...common}>
          {/* گوشی کلاسیک: بدنه، بلندگو، صفحه و کلید ناوبری */}
          <rect x="42" y="18" width="36" height="84" rx="9" />
          <path d="M54 30 H66" />
          <rect x="50" y="40" width="20" height="28" rx="3" />
          <circle cx="60" cy="86" r="5" />
        </g>
      )}
      {id === 'network' && (
        <g {...common}>
          {/* گره شبکه: شش‌ضلعی و گره مرکزی */}
          <path d="M60 55 V24 M64.3 62.5 L91 78 M55.7 62.5 L29 78" />
          <path d="M60 24 L91 42 V78 L60 96 L29 78 V42 Z" />
          <circle cx="60" cy="60" r="5" fill="var(--era-base)" />
        </g>
      )}
    </svg>
  );
}

function StageBlock({ stage }: { stage: (typeof STAGES)[number] }) {
  return (
    <div className="flex flex-col items-center">
      <StageIcon id={stage.id} />
      <div>
        <div
          className="latin hero-year text-7xl font-black opacity-20 leading-none"
          style={{ color: 'var(--era-accent)' }}
        >
          {stage.year}
        </div>
        <div className="hero-label mt-2 text-5xl font-extrabold">{stage.label}</div>
        <div className="hero-desc mt-2 text-lg text-tn-muted">{stage.desc}</div>
      </div>
    </div>
  );
}

export function HeroScene() {
  const { reduced } = useMotion();
  const finalStage = STAGES[STAGES.length - 1];

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      {/* پس‌زمینه گرید نقطه‌ای — از CSS body */}
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, var(--era-accent) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-5 py-16 text-center">
        {reduced ? (
          /* حالت کم‌حرکت: مستقیم آخرین مرحله، بدون هیچ انیمیشنی */
          <StageBlock stage={finalStage} />
        ) : (
          /*
            چرخه‌ی مرحله‌ها با CSS خالص: هر شش مرحله روی هم چیده شده‌اند و
            با animation-delay ثابت (i × 3s) به ترتیب پخش می‌شوند.
            چون تایمینگ کاملاً در CSS است و به JS/هیدریشن وابسته نیست،
            ترتیب در هر لود تازه دقیقاً یکسان است.
          */
          <div className="grid justify-items-center">
            {STAGES.map((stage, i) => (
              <div
                key={stage.id}
                className="hero-stage col-start-1 row-start-1"
                style={{ '--hero-i': i } as CSSProperties}
                data-final={i === STAGES.length - 1}
              >
                <StageBlock stage={stage} />
              </div>
            ))}
          </div>
        )}

        {/* عنوان اصلی و CTA */}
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
