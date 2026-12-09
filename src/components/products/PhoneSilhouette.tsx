import type { ReactElement } from 'react';
import type { Silhouette } from '@/data/types';

type Props = {
  type: Silhouette;
  className?: string;
  /** رنگ خط — پیش‌فرض رنگ دوره */
  color?: string;
};

export function PhoneSilhouette({ type, className = '', color = 'var(--era-accent)' }: Props) {
  const s = { fill: 'none', stroke: color, strokeWidth: 2.5, strokeLinejoin: 'round' as const };
  const soft = { fill: color, opacity: 0.35 };

  return (
    <svg viewBox="0 0 120 220" className={className} aria-hidden>
      <g data-sil-body>{BODIES[type](s, soft)}</g>
    </svg>
  );
}

type SP = Record<string, unknown>;

const BODIES: Record<Silhouette, (s: SP, soft: SP) => ReactElement> = {
  // گوشی خودرویی: جعبه + گوشی دسته‌دار
  carphone: (s, soft) => (
    <>
      <rect x="10" y="120" width="100" height="70" rx="6" {...s} />
      <rect x="22" y="134" width="46" height="18" rx="3" {...soft} />
      <rect x="78" y="40" width="26" height="76" rx="10" {...s} />
      <line x1="91" y1="116" x2="91" y2="120" {...s} />
      <circle cx="91" cy="52" r="4" {...soft} />
    </>
  ),

  // آجری با آنتن بیرونی
  brick: (s, soft) => (
    <>
      <rect x="26" y="26" width="68" height="168" rx="10" {...s} />
      <rect x="38" y="40" width="44" height="26" rx="3" {...soft} />
      <line x1="84" y1="26" x2="84" y2="6" {...s} />
      <circle cx="84" cy="6" r="3" {...soft} />
      {grid(4, 3, 38, 80, 12)}
    </>
  ),

  // کلاسیک candybar
  candybar: (s, soft) => (
    <>
      <rect x="30" y="18" width="60" height="184" rx="14" {...s} />
      <rect x="41" y="34" width="38" height="28" rx="3" {...soft} />
      <rect x="50" y="72" width="20" height="9" rx="4" {...s} />
      {grid(3, 4, 42, 94, 13)}
    </>
  ),

  // صدفی افقی با صفحه‌کلید
  communicator: (s, soft) => (
    <>
      <rect x="8" y="78" width="104" height="64" rx="8" {...s} />
      <rect x="18" y="88" width="84" height="20" rx="2" {...soft} />
      {grid(8, 2, 18, 116, 10)}
      <line x1="8" y1="110" x2="112" y2="110" {...s} strokeDasharray="4 4" opacity={0.5} />
    </>
  ),

  // کشویی
  slider: (s, soft) => (
    <>
      <rect x="28" y="14" width="64" height="150" rx="12" {...s} />
      <rect x="38" y="28" width="44" height="60" rx="3" {...soft} />
      <rect x="34" y="150" width="52" height="56" rx="10" {...s} opacity={0.6} />
      {grid(3, 3, 42, 162, 14)}
    </>
  ),

  // بدنه منحنی با درپوش
  banana: (s, soft) => (
    <>
      <path d="M44,16 C76,16 86,60 86,110 C86,160 76,204 44,204 C30,204 24,160 24,110 C24,60 30,16 44,16 Z" {...s} />
      <rect x="36" y="34" width="34" height="24" rx="3" {...soft} />
      <path d="M32,120 C32,120 52,116 72,120 L72,180 C52,184 32,180 32,180 Z" {...s} opacity={0.55} />
    </>
  ),

  // کنسول افقی
  ngage: (s, soft) => (
    <>
      <rect x="6" y="64" width="108" height="92" rx="16" {...s} />
      <rect x="44" y="78" width="32" height="40" rx="3" {...soft} />
      <circle cx="24" cy="100" r="11" {...s} />
      <circle cx="96" cy="100" r="5" {...soft} />
      <circle cx="96" cy="124" r="5" {...soft} />
    </>
  ),

  // تخته لمسی
  touch: (s, soft) => (
    <>
      <rect x="28" y="12" width="64" height="196" rx="12" {...s} />
      <rect x="35" y="26" width="50" height="152" rx="4" {...soft} />
      <circle cx="60" cy="192" r="6" {...s} />
    </>
  ),
// صدفی عمودی
'flip-phone': (s, soft) => (
  <>
    <rect x="30" y="14" width="60" height="96" rx="12" {...s} />
    <rect x="40" y="26" width="40" height="60" rx="3" {...soft} />
    <line x1="30" y1="110" x2="90" y2="110" {...s} strokeDasharray="4 4" opacity={0.5} />
    <rect x="30" y="110" width="60" height="92" rx="12" {...s} />
    {grid(3, 3, 44, 134, 14)}
  </>
),

// بدنه با صفحه‌کلید کامل
'qwerty-bar': (s, soft) => (
  <>
    <rect x="18" y="26" width="84" height="168" rx="12" {...s} />
    <rect x="30" y="40" width="60" height="50" rx="3" {...soft} />
    {grid(5, 4, 32, 112, 13)}
  </>
),

// تبلت
tablet: (s, soft) => (
  <>
    <rect x="12" y="30" width="96" height="160" rx="10" {...s} />
    <rect x="22" y="42" width="76" height="130" rx="4" {...soft} />
    <circle cx="60" cy="182" r="3" {...s} />
  </>
),

// نمایشگر چرخان
rotator: (s, soft) => (
  <>
    <rect x="34" y="70" width="52" height="130" rx="12" {...s} />
    {grid(3, 3, 44, 150, 14)}
    <g transform="rotate(20 60 60)">
      <rect x="34" y="20" width="52" height="70" rx="10" {...s} />
      <rect x="42" y="30" width="36" height="42" rx="3" {...soft} />
    </g>
  </>
),
'n9-slab': (s, soft) => (
  <>
    {/* بدنه‌ی pillow-shaped با انحنای نرم‌تر و بدون دکمه‌ی جلو */}
    <path
      d="M38,12
         C30,16 26,26 26,42
         L26,178
         C26,194 34,206 48,209
         L72,209
         C86,206 94,194 94,178
         L94,42
         C94,26 90,16 82,12
         C70,8 50,8 38,12 Z"
      {...s}
    />

    {/* نمایشگر کمی پایین‌تر و کشیده‌تر */}
    <rect x="35" y="34" width="50" height="138" rx="6" {...soft} />

    {/* اسپیکر باریک بالا */}
    <rect x="50" y="22" width="20" height="3" rx="1.5" fill="currentColor" opacity="0.45" />

    {/* اسپیکر پایین، بدون دکمه‌های ناوبری */}
    <rect x="48" y="186" width="24" height="3" rx="1.5" fill="currentColor" opacity="0.35" />

    {/* دکمه‌های کناری N9 */}
    <rect x="94" y="64" width="3" height="18" rx="1.5" fill="currentColor" opacity="0.5" />
    <rect x="94" y="88" width="3" height="18" rx="1.5" fill="currentColor" opacity="0.35" />

    {/* برش خمیده‌ی پایین برای تمایز از Lumia */}
    <path d="M45,198 C54,202 66,202 75,198" {...s} opacity={0.45} />
  </>
),

'lumia-800': (s, soft) => (
  <>
    {/* بدنه‌ی unibody با لبه‌های تخت‌تر و فرم مستطیلی‌تر */}
    <path
      d="M34,16
         L86,16
         C93,16 98,24 98,36
         L98,184
         C98,196 92,204 82,204
         L38,204
         C28,204 22,196 22,184
         L22,36
         C22,24 27,16 34,16 Z"
      {...s}
    />

    {/* نمایشگر بزرگ‌تر و بالاتر */}
    <rect x="31" y="38" width="58" height="124" rx="4" {...soft} />

    {/* اسپیکر بالایی Lumia */}
    <rect x="49" y="27" width="22" height="3" rx="1.5" fill="currentColor" opacity="0.45" />

    {/* سه دکمه‌ی Windows Phone پایین، مهم‌ترین تفاوت سایه */}
    <circle cx="44" cy="180" r="3.5" fill="currentColor" opacity="0.55" />
    <rect x="57" y="176.5" width="7" height="7" rx="1" fill="currentColor" opacity="0.55" />
    <path
      d="M75,177 L81,180.5 L75,184 Z"
      fill="currentColor"
      opacity="0.55"
    />

    {/* درگاه/درپوش بالایی که Lumia 800 را از N9 جدا می‌کند */}
    <rect x="40" y="14" width="20" height="4" rx="1.5" fill="currentColor" opacity="0.35" />
    <rect x="65" y="14" width="14" height="4" rx="1.5" fill="currentColor" opacity="0.25" />

    {/* دکمه‌ی کناری کوتاه‌تر */}
    <rect x="98" y="70" width="3" height="24" rx="1.5" fill="currentColor" opacity="0.45" />
  </>
),
};

/** شبکه‌ی دکمه‌ها */
function grid(cols: number, rows: number, x0: number, y0: number, gap: number) {
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      out.push(
        <circle key={`${r}-${c}`} cx={x0 + c * gap} cy={y0 + r * gap} r="3"
                fill="currentColor" opacity="0.4" />,
      );
  return <g style={{ color: 'var(--era-accent)' }}>{out}</g>;
}
