import type { EraId } from './types';

export interface SummaryBeat {
  eventId: string;
  era: EraId;
  year: string;
  headline: string;   // یک جمله، همان چیزی که باید یادش بماند
}

/** فقط رویدادهای high/medium که ستون فقرات روایت‌اند */
export const summaryBeats: SummaryBeat[] = [
  { eventId: 'founding-1865', era: 'paper', year: '۱۸۶۵',
    headline: 'نوکیا به‌عنوان یک کارخانه‌ی کاغذ شروع شد.' },
  { eventId: 'merger-1967', era: 'conglomerate', year: '۱۹۶۷',
    headline: 'ادغام سه شرکت؛ بخش الکترونیک بعدها کل شرکت شد.' },
  { eventId: 'first-gsm-call-1991', era: 'signal', year: '۱۹۹۱',
    headline: 'اولین تماس GSM جهان با تجهیزات نوکیا برقرار شد.' },
  { eventId: 'passes-motorola-1998', era: 'golden-age', year: '۱۹۹۸',
    headline: 'نوکیا بزرگ‌ترین فروشنده‌ی تلفن همراه جهان شد.' },
  { eventId: 'peak-share-2008', era: 'breaking-point', year: '۲۰۰۸',
    headline: 'سهم بازار به اوج ۳۸٫۶٪ رسید، یک سال بعد از آیفون.' },
  { eventId: 'microsoft-deal-closed-2014', era: 'separation', year: '۲۰۱۴',
    headline: 'بخش گوشی به مایکروسافت رفت؛ شرکت مستقل ماند.' },
  { eventId: 'nokia-today-2025', era: 'network', year: '۲۰۲۵',
    headline: 'نوکیای امروز: زیرساخت شبکه، 5G و فیبر نوری.' },
];
