import type { LicensedImage as Img } from '@/data/types';
import { assetUrl } from '@/lib/asset';

export function LicensedImage({
  image, fallbackLabel, className = '',
}: { image?: Img; fallbackLabel: string; className?: string }) {
  if (!image) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 border
                       border-dashed border-tn-line bg-tn-panel/40 p-4 text-center ${className}`}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none"
             stroke="var(--color-tn-muted)" strokeWidth="1.5" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="9" r="1.8" />
          <path d="M21 16l-5-5-7 7" />
        </svg>
        <span className="text-[11px] leading-tight text-tn-muted">
          تصویر دارای مجوز برای «{fallbackLabel}» هنوز ثبت نشده است
        </span>
      </div>
    );
  }

  return (
    <figure className={className}>
      <img
        src={assetUrl(image.src)}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        width={image.width ?? 800}
        height={image.height ?? 1000}
        className="h-full w-full rounded-card object-cover"
      />
      <figcaption className="mt-2 text-[11px] text-tn-muted">
        <a href={image.sourcePage} target="_blank" rel="noreferrer" className="hover:text-tn-cyan">
          {image.author}
        </a>
        {' — '}
        <span className="latin">{image.license}</span>
      </figcaption>
    </figure>
  );
}
