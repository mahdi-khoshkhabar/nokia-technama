import { timeline } from '../src/data/timeline';
import { people } from '../src/data/people';
import { products } from '../src/data/products';
import { metrics } from '../src/data/metrics';
import { sources } from '../src/data/sources';
import { videoChapters, videoMeta } from '../src/data/videoChapters';
import { imageSlots } from '../src/data/imageSlots';
import { siteConfig } from '../src/config/site';
import type { LicensedImage } from '../src/data/types';

const sourceIds = new Set(sources.map((s) => s.id));
const errors: string[] = [];
const warnings: string[] = [];

type HasSources = { id: string; sourceIds: string[]; confidence?: string };

function check(kind: string, rows: HasSources[]) {
  for (const r of rows) {
    if (!r.sourceIds || r.sourceIds.length === 0) {
      if (r.confidence === 'unverified') {
        warnings.push(`[${kind}] «${r.id}» منبع ندارد اما unverified است (در production حذف می‌شود).`);
      } else {
        errors.push(`[${kind}] «${r.id}» هیچ sourceId ندارد ولی unverified هم نیست.`);
      }
    }
    for (const sid of r.sourceIds ?? []) {
      if (!sourceIds.has(sid)) {
        errors.push(`[${kind}] «${r.id}» به منبع ناشناخته «${sid}» ارجاع می‌دهد.`);
      }
    }
  }
}

check('timeline', timeline);
check('people', people);
check('products', products);
metrics.forEach((s) =>
  check(`metric:${s.id}`, s.points.map((p, i) => ({ id: `${s.id}#${i}`, ...p })) as HasSources[]),
);

// ——— مرحله ۶: کامل بودن متادیتای تصاویر دارای مجوز ———
const ALLOWED: string[] = [
  'CC0', 'CC-BY-2.0', 'CC-BY-3.0', 'CC-BY-4.0',
  'CC-BY-SA-2.0', 'CC-BY-SA-3.0', 'CC-BY-SA-4.0',
  'public-domain', 'technama-original',
];

function checkImage(kind: string, id: string, img?: LicensedImage) {
  if (!img) return;
  const missing = (['src', 'sourcePage', 'author', 'license', 'alt', 'verifiedAt'] as const)
    .filter((k) => !img[k]);
  if (missing.length) {
    errors.push(`[${kind}] «${id}» تصویر دارد ولی این فیلدها خالی‌اند: ${missing.join(', ')}`);
  }
  if (img.license && !ALLOWED.includes(img.license)) {
    errors.push(`[${kind}] «${id}» مجوز غیرمجاز «${img.license}» دارد.`);
  }
  if ((img.license as string) === 'technama-original' && img.author !== 'TechNama') {
    errors.push(`[${kind}] «${id}» مجوز اختصاصی دارد ولی پدیدآورنده TechNama نیست.`);
  }
}

products.forEach((p) => checkImage('product-image', p.id, p.image));
people.forEach((p) => checkImage('person-portrait', p.id, p.portrait));

// ——— مرحله ۷: یک واحد برای هر محور؛ takeaway اجباری ———
for (const m of metrics) {
  if (m.renderer !== 'stat-cards') {
    const units = new Set(m.points.map((p) => p.unit));
    if (units.size > 1) {
      errors.push(
        `[metric] «${m.id}» renderer=${m.renderer} ولی ${units.size} واحد مختلف دارد (${[...units].join(', ')}). ` +
        `یورو و دلار و درصد نمی‌توانند روی یک محور بنشینند — یا سری را جدا کنید یا renderer را stat-cards کنید.`,
      );
    }
  }
  if (!m.takeaway) {
    warnings.push(`[metric] «${m.id}» takeaway ندارد. کاربر باید در یک جمله بفهمد چرا این نمودار مهم است.`);
  }
}

// ——— مرحله ۳: اگر ویدیو زنده است، فصل‌ها باید زمان واقعی داشته باشند ———
if (!videoMeta.isPlaceholder) {
  const empty = videoChapters.filter((c) => c.start === '00:00' && c.end === '00:00');
  if (empty.length) {
    console.error('\n❌ ویدیو زنده اعلام شده اما این فصل‌ها زمان ندارند:\n  - '
      + empty.map((c) => c.id).join('\n  - '));
    process.exit(1);
  }
}

// ——— مرحله ۸: اسلات‌های تصویر اولویت ۱ (هشدار) و alt معنادار (خطا) ———
const p1Missing = imageSlots
  .filter((s) => s.priority === 1)
  .filter((s) => !products.find((p) => p.id === s.targetId)?.image);

if (p1Missing.length) {
  warnings.push(
    `${p1Missing.length} اسلات تصویر اولویت ۱ هنوز پر نشده است: ` +
    p1Missing.map((s) => s.targetId).join(', ') +
    ' — سایت بدون آن‌ها منتشر می‌شود ولی موزه فقط سیلوئت نشان می‌دهد.',
  );
}

for (const p of products) {
  if (p.image && (!p.image.alt || p.image.alt.length < 15)) {
    errors.push(`[product-image] «${p.id}» alt معنادار ندارد. alt آماده در imageSlots.ts هست.`);
  }
}

// ——— مرحله ۱۰: هیچ مقدار TODOای نباید به انتشار برسد ———
const todoFields = Object.entries(siteConfig)
  .filter(([, v]) => typeof v === 'string' && v.startsWith('TODO:'));

if (todoFields.length) {
  errors.push(
    `❌ مقادیر زیر در src/config/site.ts هنوز TODO هستند و برای انتشار باید پر شوند:\n` +
    todoFields.map(([k, v]) => `  - ${k}: ${v}`).join('\n'),
  );
}

if (warnings.length) {
  console.warn('\n⚠️  هشدار داده:\n' + warnings.map((w) => '  - ' + w).join('\n'));
}
if (errors.length) {
  console.error('\n❌ خطای داده (build متوقف شد):\n' + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`\n✅ اعتبارسنجی داده موفق بود. ${timeline.length} رویداد، ${people.length} نفر، ${products.length} محصول بررسی شد.`);
