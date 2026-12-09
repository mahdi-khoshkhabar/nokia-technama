import { writeFileSync, mkdirSync } from 'node:fs';
import { eras } from '../src/data/eras';
import { products } from '../src/data/products';
import { people } from '../src/data/people';

const SITE = process.env.SITE_URL ?? 'https://nokia.technama.example';
const today = new Date().toISOString().slice(0, 10);

type Entry = { loc: string; priority: number; changefreq: string };

const entries: Entry[] = [
  { loc: '/', priority: 1.0, changefreq: 'monthly' },
  { loc: '/watch', priority: 0.9, changefreq: 'weekly' },
  { loc: '/products', priority: 0.8, changefreq: 'monthly' },
  { loc: '/people', priority: 0.8, changefreq: 'monthly' },
  { loc: '/data', priority: 0.7, changefreq: 'monthly' },
  { loc: '/sources', priority: 0.6, changefreq: 'monthly' },
  { loc: '/about', priority: 0.5, changefreq: 'yearly' },
];

eras.forEach((e) => entries.push({ loc: `/chapter/${e.id}`, priority: 0.9, changefreq: 'monthly' }));

// فقط رکوردهایی که در production دیده می‌شوند وارد sitemap می‌شوند
products
  .filter((p) => p.confidence !== 'unverified')
  .forEach((p) => entries.push({ loc: `/products/${p.id}`, priority: 0.7, changefreq: 'yearly' }));

people
  .filter((p) => p.confidence !== 'unverified')
  .forEach((p) => entries.push({ loc: `/people/${p.id}`, priority: 0.7, changefreq: 'yearly' }));

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  entries.map((e) =>
    `  <url>\n` +
    `    <loc>${SITE}${e.loc}</loc>\n` +
    `    <lastmod>${today}</lastmod>\n` +
    `    <changefreq>${e.changefreq}</changefreq>\n` +
    `    <priority>${e.priority.toFixed(1)}</priority>\n` +
    `  </url>\n`,
  ).join('') +
  `</urlset>\n`;

mkdirSync('public', { recursive: true });
writeFileSync('public/sitemap.xml', xml);
console.log(`✅ sitemap.xml با ${entries.length} آدرس ساخته شد.`);
