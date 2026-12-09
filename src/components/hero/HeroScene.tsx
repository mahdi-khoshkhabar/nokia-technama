import type { CSSProperties } from 'react';
import { useMotion } from '@/providers/MotionProvider';
import { Button } from '@/components/ui/Button';
import { assetUrl } from '@/lib/asset';
import type { LicensedImage } from '@/data/types';

const STAGES = [
  { id: 'paper',   year: '۱۸۶۵', label: 'کاغذ',    desc: 'یک کارخانه کنار رودخانه‌ی Nokia' },
  { id: 'rubber',  year: '۱۸۹۸', label: 'لاستیک',  desc: 'Finnish Rubber Works — صنعت دوم' },
  { id: 'cable',   year: '۱۹۱۲', label: 'کابل',    desc: 'سومین ستون: Finnish Cable Works' },
  { id: 'signal',  year: '۱۹۹۱', label: 'سیگنال',  desc: 'اولین تماس GSM جهان' },
  { id: 'phone',   year: '۲۰۰۰', label: 'گوشی',    desc: 'بزرگ‌ترین فروشنده‌ی تلفن همراه' },
  { id: 'network', year: '۲۰۲۵', label: 'شبکه',    desc: 'ستون فقرات ۵G جهان' },
] as const;

type StageId = (typeof STAGES)[number]['id'];

type HeroPhoto = LicensedImage & { objectPosition: string };

/**
 * عکس واقعی هر مرحله — فقط از Wikimedia Commons با مجوز آزادِ راستی‌آزمایی‌شده
 * روی صفحه‌ی فایل (جزئیات کامل در PHOTOS-LOG.md، بخش «Hero photos»).
 */
const HERO_PHOTOS: Record<StageId, HeroPhoto> = {
  paper: {
    src: '/images/hero/hero-paper.jpg',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:Nokianvirta_1.jpg',
    author: 'kallerna',
    license: 'CC-BY-SA-4.0',
    alt: 'کارخانه‌ی تاریخی نوکیا در جزیره‌ی ته‌داساری، کنار رودخانه‌ی نوکیان‌ویرتا در شهر نوکیا، فنلاند',
    verifiedAt: '2026-12-09',
    width: 1280,
    height: 853,
    objectPosition: 'center',
  },
  rubber: {
    src: '/images/hero/hero-rubber.jpg',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:Kumihansikkaiden_valmistusta_Suomen_Gummitehdas_Oy_n_Nokian_tehtaalla_1933_(HK19620312-139).tif',
    author: 'Aarne Pietinen',
    license: 'CC-BY-4.0',
    alt: 'دستگاه ساخت دستکش لاستیکی در کارخانه‌ی نوکیای صنایع لاستیک فنلاند، سال ۱۹۳۳',
    verifiedAt: '2026-12-09',
    width: 1280,
    height: 1921,
    objectPosition: '50% 30%',
  },
  cable: {
    src: '/images/hero/hero-cable.jpg',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:Suomen_Kaapelitehdas_Oy_(Finska_Kabelfabriken_Ab)_1921_(HK8304-20.8).tif',
    author: 'Artur Faltin',
    license: 'CC-BY-4.0',
    alt: 'ساختمان کارخانه‌ی کابل فنلاند در هلسینکی، سال ۱۹۲۱',
    verifiedAt: '2026-12-09',
    width: 1280,
    height: 913,
    objectPosition: 'center',
  },
  signal: {
    src: '/images/hero/hero-signal.jpg',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:Nokia_DE21_GSM_base_station_Elisa_Telephone_Museum.jpg',
    author: 'Antti Leppänen',
    license: 'CC-BY-4.0',
    alt: 'ایستگاه پایه‌ی GSM نوکیا مدل DE21 شبکه‌ی رادیولینیا در موزه‌ی تلفن الیسا؛ از نخستین تجهیزات شبکه‌ی GSM جهان',
    verifiedAt: '2026-12-09',
    width: 1280,
    height: 1929,
    objectPosition: '50% 32%',
  },
  phone: {
    src: '/images/hero/hero-phone.jpg',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:Nokia-3310.png',
    author: 'Foxbeefly',
    license: 'CC-BY-SA-4.0',
    alt: 'نوکیا ۳۳۱۰ آبی، گوشی کلاسیک پرفروش نوکیا',
    verifiedAt: '2026-12-09',
    width: 800,
    height: 533,
    objectPosition: 'center',
  },
  network: {
    src: '/images/hero/hero-network.jpg',
    sourcePage: 'https://commons.wikimedia.org/wiki/File:2019-07-21_-_Vodafone_5G_Standort_Hattstedt_-_5G_Sektor.jpg',
    author: 'Fabian Horst',
    license: 'CC-BY-SA-4.0',
    alt: 'آنتن‌ها و تجهیزات ایستگاه پایه‌ی 5G روی دکل مخابراتی',
    verifiedAt: '2026-12-09',
    width: 1280,
    height: 960,
    objectPosition: '50% 40%',
  },
};

/**
 * آیکن‌های مینیمال هر مرحله — فقط خط (stroke) با هندسه‌ی ساده،
 * بدون fill و بدون ساب‌پث‌های تو در تو؛ جایگزین شکل‌های morph قبلی.
 */
function StageIcon({ id, badge = false }: { id: StageId; badge?: boolean }) {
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
      className={
        badge
          ? 'h-full w-full'
          : 'w-48 md:w-64 drop-shadow-[0_0_40px_var(--era-accent)]'
      }
      style={badge ? undefined : { filter: 'drop-shadow(0 0 32px var(--era-accent))' }}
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
  const photo = HERO_PHOTOS[stage.id];
  return (
    <div className="flex flex-col items-center">
      {photo ? (
        <figure className="relative mb-7">
          <img
            src={assetUrl(photo.src)}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            decoding="async"
            className="h-52 w-80 max-w-[86vw] rounded-[1.75rem] border border-tn-line object-cover md:h-64 md:w-[26rem]"
            style={{ objectPosition: photo.objectPosition }}
          />
          {/* سایه‌ی ملایم پایین قاب تا اعتبار عکس خوانا بماند */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-[1.75rem] bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          {/* آیکن مرحله، نشانِ گوشه‌ی عکس */}
          <div className="absolute -bottom-5 start-4 flex h-16 w-16 items-center justify-center rounded-full border border-tn-line bg-tn-ink/90 p-3.5 shadow-lg backdrop-blur md:h-[4.5rem] md:w-[4.5rem]">
            <StageIcon id={stage.id} badge />
          </div>
          {/* اعتبار عکس: پدیدآورنده — مجوز */}
          <figcaption className="absolute bottom-2.5 end-4 text-[10px] leading-none text-white/85 [text-shadow:0_1px_4px_rgba(0,0,0,0.85)]">
            <a
              href={photo.sourcePage}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              className="hover:text-white hover:underline"
            >
              {photo.author}
            </a>
            {' — '}
            <span className="latin">{photo.license}</span>
          </figcaption>
        </figure>
      ) : (
        <StageIcon id={stage.id} />
      )}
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
