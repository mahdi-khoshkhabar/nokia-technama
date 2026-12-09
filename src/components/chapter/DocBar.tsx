import { Link } from 'react-router-dom';
import type { EraId } from '@/data/types';
import { videoMeta, videoChapterByEra } from '@/data/videoChapters';
import { useDeepLinkTime } from '@/hooks/useDeepLinkTime';
import { toFa } from '@/utils/digits';

function PlayGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="shrink-0">
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 8l6 4-6 4z" fill="currentColor" />
    </svg>
  );
}

export function DocBar({ era }: { era: EraId }) {
  const vc = videoChapterByEra(era);
  const deepTime = useDeepLinkTime();

  // حالت ۱: placeholder — ویدیو هنوز منتشر نشده
  if (videoMeta.isPlaceholder) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-card border border-tn-line
                      bg-tn-panel/70 px-5 py-4 text-sm">
        <span className="text-tn-cyan"><PlayGlyph /></span>
        <span className="text-tn-text">این فصل به‌زودی در مستند تک‌نما منتشر می‌شود.</span>
        <a href={videoMeta.channelUrl} target="_blank" rel="noreferrer"
           className="rounded-pill border border-tn-cyan/70 px-4 py-1.5 text-tn-cyan hover:bg-tn-cyan/10">
          اطلاع‌رسانی انتشار در یوتیوب
        </a>
        <Link to="/summary" className="text-tn-cyan hover:underline">یا خلاصه‌ی دو دقیقه‌ای را بخوان</Link>
      </div>
    );
  }

  // حالت ۳: کاربر از عمیق‌لینک ویدیو آمده
  if (deepTime) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-card border px-5 py-4 text-sm"
           style={{ borderColor: 'var(--era-accent)' }}>
        <span style={{ color: 'var(--era-accent)' }}><PlayGlyph /></span>
        <span className="text-tn-text">
          شما در دقیقه <span className="latin font-bold">{toFa(deepTime)}</span> مستند هستید.
          اینجا جزئیات بیشترِ همین بخش است.
        </span>
        {videoMeta.videoUrl && (
          <a href={videoMeta.videoUrl} target="_blank" rel="noreferrer"
             className="rounded-pill border border-tn-cyan/70 px-4 py-1.5 text-tn-cyan hover:bg-tn-cyan/10">
            بازگشت به ویدیو
          </a>
        )}
      </div>
    );
  }

  // حالت ۲: ویدیو زنده، ولی بدون عمیق‌لینک
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-card border border-tn-line
                    bg-tn-panel/70 px-5 py-4 text-sm">
      <span className="text-tn-cyan"><PlayGlyph /></span>
      <span className="text-tn-text">
        این بخش در دقیقه <span className="latin font-bold">{toFa(vc?.start ?? '00:00')}</span> مستند است.
      </span>
      {videoMeta.videoUrl && (
        <a href={`${videoMeta.videoUrl}`} target="_blank" rel="noreferrer"
           className="rounded-pill border border-tn-cyan/70 px-4 py-1.5 text-tn-cyan hover:bg-tn-cyan/10">
          تماشای این بخش
        </a>
      )}
    </div>
  );
}
