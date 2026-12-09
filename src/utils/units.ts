import { toFa } from './digits';
import type { MetricPoint } from '@/data/types';

export const UNIT_LABEL: Record<MetricPoint['unit'], string> = {
  EUR_bn: 'میلیارد یورو',
  USD_bn: 'میلیارد دلار',
  EUR_m: 'میلیون یورو',
  percent: 'درصد',
  people: 'نفر',
};

/** نشان کوتاه برای کنار عنوان نمودار */
export const UNIT_BADGE: Record<MetricPoint['unit'], string> = {
  EUR_bn: '€ bn', USD_bn: '$ bn', EUR_m: '€ m', percent: '٪', people: 'نفر',
};

/** قالب‌بندی برای نمایش */
export function formatValue(v: number, unit: MetricPoint['unit']): string {
  switch (unit) {
    case 'percent': return toFa(v.toFixed(v < 10 ? 1 : 0)) + '٪';
    case 'people':
      return v >= 1000 ? toFa(Math.round(v / 1000)) + ' هزار' : toFa(Math.round(v));
    case 'EUR_bn':
    case 'USD_bn': {
      const txt = v % 1 === 0 ? String(v) : v.toFixed(1);
      return toFa(txt);
    }
    /* در حین انیمیشن شمارش، v اعشاریِ خام است؛ بدون گرد کردن، رشته‌ی رقم‌های
       طولانی رندر می‌شود و از کارت بیرون می‌زند — همیشه عدد صحیح نشان بده */
    case 'EUR_m': return toFa(Math.round(v));
  }
}

/** نشان رنگی هر واحد — برای تمایز سریع یورو از دلار */
export const UNIT_COLOR: Record<MetricPoint['unit'], string> = {
  EUR_bn: '#22C7EE',
  USD_bn: '#F26D6D',
  EUR_m:  '#22C7EE',
  percent: '#FBBF24',
  people:  '#9BD84E',
};
