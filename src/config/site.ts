/**
 * پیش از انتشار:
 * این فایل را باز کنید، هر مقدار TODO را با مقدار واقعی جایگزین کنید.
 * سپس `npm run validate` و `npm run build` را اجرا کنید.
 * اگر هر TODO ای باقی بماند، build متوقف می‌شود.
 */

export const siteConfig = {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // گروه ۱: مقادیری که شما باید بدهید
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  /** دامنه‌ی کامل بدون اسلش انتهایی. مثال: https://nokia.technama.ir
   *  فعلاً دامنه‌ی نمونه‌ی خود اسناد پروژه است؛ پیش از انتشار با دامنه‌ی واقعی جایگزین شود. */
  siteUrl: 'https://nokia.technama.example',

  /** لینک کامل ویدیوی یوتیوب پس از انتشار. مثال: https://www.youtube.com/watch?v=abc123
   *  ویدیو هنوز منتشر نشده است (videoMeta.isPlaceholder = true)؛ پس از انتشار مقدار واقعی اینجا بنشیند. */
  videoUrl: null,

  /** مدت کل ویدیو. مثال: '48:32' — پس از انتشار ویدیو پر شود. */
  videoDuration: null,

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // گروه ۲: مقادیری که آماده‌اند
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  channelUrl: 'https://www.youtube.com/@TechNamaFA',
  channelHandle: '@TechNamaFA',
  siteName: 'تک‌نما',
  siteTitle: 'نوکیا: از کاغذ تا شبکه',
  siteDescription: 'روایت تعاملی ۱۶۰ سال تاریخ نوکیا؛ محصولات، آدم‌ها و داده‌ها، با منبع.',
  defaultOgImage: '/og/technama-banner.png',
} as const;

export type SiteConfig = typeof siteConfig;
