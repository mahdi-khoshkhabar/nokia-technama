interface Props {
  size?: number;
  /** فقط آیکن Play، بدون wordmark — برای فضای کوچک مثل فاویکون داخلی */
  iconOnly?: boolean;
  /** رنگ wordmark را override می‌کند */
  wordmarkColor?: string;
}

/**
 * لوگوی رسمی TechNama — همان نشانی که در تصویر پروفایل چنل یوتیوب
 * (teknama-profile-800x800.png) استفاده شده و اینجا به‌صورت برداری
 * بازترسیم شده است:
 * مثلث Play فیروزه‌ای (#22D3EE) در مرکز دو حلقه‌ی هم‌مرکز —
 * حلقه‌ی ضخیم سبزآبی تیره (#0F3E55) و حلقه‌ی بیرونی باریک فیروزه‌ای.
 * تناسبات حلقه‌ها و مثلث از روی فایل رسمی اندازه‌گیری شده‌اند.
 */
export function TechNamaLogo({ size = 48, iconOnly = false, wordmarkColor = '#F5F7FB' }: Props) {
  const height = size;
  const width = iconOnly ? size : (size / 72) * 240;
  const viewBox = iconOnly ? '0 0 72 72' : '0 0 240 72';

  return (
    <svg
      viewBox={viewBox}
      width={width}
      height={height}
      role="img"
      aria-label="تک‌نما — TechNama"
      className="inline-block"
    >
      {/* نشان رسمی: حلقه‌ی ضخیم سبزآبی تیره */}
      <circle cx="36" cy="36" r="28" fill="none" stroke="#0F3E55" strokeWidth="6.3" />
      {/* حلقه‌ی بیرونی باریک فیروزه‌ای */}
      <circle cx="36" cy="36" r="34.1" fill="none" stroke="#22D3EE" strokeWidth="1.8" />
      {/* مثلث Play */}
      <path d="M23 22 L49.5 36 L23 50 Z" fill="#22D3EE" />

      {!iconOnly && (
        <>
          <text
            x="78"
            y="46"
            fontFamily="Vazirmatn, Tahoma, sans-serif"
            fontWeight="900"
            fontSize="34"
            fill={wordmarkColor}
            direction="rtl"
            textAnchor="start"
          >
            تک‌نما
          </text>
          <rect x="78" y="54" width="32" height="3" rx="1.5" fill="#FBBF24" />
        </>
      )}
    </svg>
  );
}
