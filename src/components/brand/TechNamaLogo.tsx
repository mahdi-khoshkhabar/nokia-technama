interface Props {
  size?: number;
  /** فقط آیکن Play، بدون wordmark — برای فضای کوچک مثل فاویکون داخلی */
  iconOnly?: boolean;
  /** رنگ wordmark را override می‌کند */
  wordmarkColor?: string;
}

/**
 * لوگوی TechNama.
 * نسخه فعلی بر اساس توصیف برند مرحله ۱ بازسازی شده است.
 * وقتی فایل برداری رسمی رسید، این کامپوننت را جایگزین کنید.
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
      data-reconstructed="true"
      className="inline-block"
    >
      <defs>
        <linearGradient id="tn-play-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22C7EE" />
          <stop offset="1" stopColor="#1AA8CC" />
        </linearGradient>
      </defs>

      <g transform="translate(36, 36)">
        <circle cx="0" cy="0" r="28" fill="url(#tn-play-grad)" />
        <circle cx="0" cy="0" r="28" fill="none" stroke="#FBBF24" strokeWidth="1.5" opacity="0.9" />
        <path d="M -8,-12 L 14,0 L -8,12 Z" fill="#0B1229" />
      </g>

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
