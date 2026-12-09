import type { MetricSeries } from './types';

export const metrics: MetricSeries[] = [
  {
    id: 'net-sales-1996-2001',
    title: 'رشد گردش مالی در عصر طلایی',
    renderer: 'slope',
    era: 'golden-age',
    takeaway: 'در پنج سال، گردش مالی تقریباً پنج برابر شد.',
    points: [
      { year: 1996, value: 6.5, unit: 'EUR_bn', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { year: 2001, value: 31,  unit: 'EUR_bn', sourceIds: ['wiki-nokia'], confidence: 'medium' },
    ],
  },
  {
    id: 'market-share',
    title: 'سهم نوکیا از بازار جهانی تلفن همراه',
    renderer: 'slope',
    era: 'breaking-point',
    takeaway: 'اوج در ۲۰۰۸ رقم خورد؛ یک سال بعد از معرفی آیفون.',
    points: [
      { year: 2000, value: 30,   unit: 'percent', label: 'تقریبی', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { year: 2008, value: 38.6, unit: 'percent', sourceIds: ['wiki-nokia'], confidence: 'medium' },
    ],
    caveat:
      'ارقام ۴۰٫۴٪ و ۵۱٪ برای فصل چهارم ۲۰۰۷ که در بعضی منابع می‌آید احتمالاً معیار اندازه‌گیری متفاوتی دارند. تا تطبیق با گزارش سالانه یا Gartner، در نمودار نمی‌آیند.',
  },
  {
    id: 'finland-weight-2000',
    title: 'وزن نوکیا در اقتصاد فنلاند — سال ۲۰۰۰',
    renderer: 'h-bars',
    era: 'golden-age',
    takeaway: 'یک شرکت، به اندازه‌ی بخش بزرگی از یک اقتصاد ملی.',
    points: [
      { year: 2000, value: 4,  unit: 'percent', label: 'تولید ناخالص داخلی',  sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { year: 2000, value: 21, unit: 'percent', label: 'صادرات',               sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { year: 2000, value: 70, unit: 'percent', label: 'ارزش بازار بورس هلسینکی', sourceIds: ['wiki-nokia'], confidence: 'medium' },
    ],
    caveat: 'این سه عدد با یکدیگر «قابل جمع» نیستند؛ سه نسبت از سه چیز متفاوت‌اند.',
  },
  {
    id: 'nokia-2025',
    title: 'نوکیا در ۲۰۲۵',
    renderer: 'stat-cards',
    era: 'network',
    takeaway: 'شرکتی متوسط‌تر از اوجش، ولی سودآور و روی مسیر دوم.',
    points: [
      { year: 2025, value: 19.889, unit: 'EUR_bn', label: 'درآمد',       sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { year: 2025, value: 2,      unit: 'EUR_bn', label: 'سود عملیاتی', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { year: 2025, value: 651,    unit: 'EUR_m',  label: 'سود خالص',    sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { year: 2025, value: 78005,  unit: 'people', label: 'کارکنان',     sourceIds: ['wiki-nokia'], confidence: 'medium' },
    ],
    caveat:
      'فقط «stat-cards» می‌تواند مقادیری با واحدهای مختلف داشته باشد، چون هر مقدار کارت مستقل خودش را دارد و روی محور مشترک نمی‌نشیند.',
  },
];

export const metricById = (id: string) => metrics.find((m) => m.id === id);
