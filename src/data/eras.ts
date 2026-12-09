import type { Era } from './types';

export const eras: Era[] = [
  { id: 'paper', order: 1, title: 'کاغذ، لاستیک، کابل', subtitle: '۱۸۶۵ تا ۱۹۶۶',
    range: [1865, 1966], palette: { base: '#1A1610', accent: '#D9B77E' } },
  { id: 'conglomerate', order: 2, title: 'یک نام، چهار صنعت', subtitle: '۱۹۶۷ تا ۱۹۸۷',
    range: [1967, 1987], palette: { base: '#0F1A17', accent: '#5BD6A0' } },
  { id: 'signal', order: 3, title: 'اولین سیگنال', subtitle: '۱۹۸۸ تا ۱۹۹۲',
    range: [1988, 1992], palette: { base: '#0A1530', accent: '#22C7EE' } },
  { id: 'golden-age', order: 4, title: 'عصر طلایی', subtitle: '۱۹۹۲ تا ۲۰۰۷',
    range: [1992, 2007], palette: { base: '#0B1D45', accent: '#9BD84E' } },
  { id: 'breaking-point', order: 5, title: 'نقطه شکست', subtitle: '۲۰۰۷ تا ۲۰۱۳',
    range: [2007, 2013], palette: { base: '#1A1220', accent: '#F26D6D' } },
  { id: 'separation', order: 6, title: 'جدایی', subtitle: '۲۰۱۳ تا ۲۰۱۶',
    range: [2013, 2016], palette: { base: '#14161C', accent: '#A7B0C2' } },
  { id: 'network', order: 7, title: 'نوکیای امروز', subtitle: '۲۰۱۶ تا امروز',
    range: [2016, 'now'], palette: { base: '#060B1A', accent: '#4F8BFF' } },
];

export const eraById = (id: Era['id']) => eras.find((e) => e.id === id)!;
