import type { EraId } from './types';

export interface VideoMeta {
  isPlaceholder: boolean;        // تا انتشار ویدیو true می‌ماند
  videoUrl: string | null;       // لینک کامل یوتیوب پس از انتشار
  channelUrl: string;
  totalDuration?: string;        // 'mm:ss' پس از انتشار
}

export interface VideoChapter {
  id: string;
  era: EraId;
  order: number;
  title: string;
  start: string;   // 'mm:ss' — placeholder تا انتشار
  end: string;
  /** رویدادهای تکمیلی که فقط در سایت هستند و در ویدیو نیامده‌اند */
  extraEventIds: string[];
}

export const videoMeta: VideoMeta = {
  isPlaceholder: true,
  videoUrl: null,
  channelUrl: 'https://www.youtube.com/@TechNamaFA',
};

/**
 * زمان‌های زیر placeholder هستند و فقط برای تست چیدمان نوار و صفحه تماشا
 * گذاشته شده‌اند. پس از انتشار ویدیو، start/end واقعی را جایگزین کنید و
 * videoMeta.isPlaceholder را false کنید. بقیه سایت خودکار به‌روزرسانی می‌شود.
 */
export const videoChapters: VideoChapter[] = [
  { id: 'vc-paper',         era: 'paper',          order: 1, title: 'کاغذ، لاستیک، کابل', start: '00:00', end: '00:00', extraEventIds: ['three-companies-1922'] },
  { id: 'vc-conglomerate',  era: 'conglomerate',   order: 2, title: 'یک نام، چهار صنعت',   start: '00:00', end: '00:00', extraEventIds: ['acquisitions-1984-1987'] },
  { id: 'vc-signal',        era: 'signal',         order: 3, title: 'اولین سیگنال',        start: '00:00', end: '00:00', extraEventIds: ['first-gsm-call-1991'] },
  { id: 'vc-golden-age',    era: 'golden-age',     order: 4, title: 'عصر طلایی',           start: '00:00', end: '00:00', extraEventIds: ['finland-economy-2000'] },
  { id: 'vc-breaking-point',era: 'breaking-point', order: 5, title: 'نقطه شکست',           start: '00:00', end: '00:00', extraEventIds: ['peak-share-2008'] },
  { id: 'vc-separation',    era: 'separation',     order: 6, title: 'جدایی',               start: '00:00', end: '00:00', extraEventIds: ['microsoft-deal-closed-2014'] },
  { id: 'vc-network',       era: 'network',        order: 7, title: 'نوکیای امروز',        start: '00:00', end: '00:00', extraEventIds: ['nokia-today-2025'] },
];

export const videoChapterByEra = (era: EraId) =>
  videoChapters.find((c) => c.era === era);
