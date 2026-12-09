import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts } from '@/data/getters';
import { eras } from '@/data/eras';
import { ProductCard } from '@/components/products/ProductCard';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { useReveal } from '@/hooks/useReveal';
import { toFa } from '@/utils/digits';
import { SilhouetteGame } from '@/components/games/SilhouetteGame';

const FAMILIES: { id: string; label: string }[] = [
  { id: 'mobira', label: 'Mobira' },
  { id: 'classic', label: 'کلاسیک' },
  { id: 'communicator', label: 'Communicator' },
  { id: 'nseries', label: 'سری N' },
  { id: 'symbian', label: 'Symbian' },
  { id: 'meego', label: 'MeeGo' },
  { id: 'lumia', label: 'Lumia' },
  { id: 'hmd', label: 'دوره HMD' },
];

export default function Products() {
  const all = getProducts();
  const gamePool = all.filter((product) =>
    [
      'candybar',
      'communicator',
      'slider',
      'banana',
      'ngage',
      'flip-phone',
      'qwerty-bar',
      'tablet',
      'rotator',
      'n9-slab',
      'lumia-800',
    ].includes(product.silhouette),
  );
  const [q, setQ] = useState('');
  const [era, setEra] = useState<string | null>(null);
  const [family, setFamily] = useState<string | null>(null);
  const [sortDesc, setSortDesc] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const nav = useNavigate();

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = all.filter((p) => {
      if (era && p.era !== era) return false;
      if (family && p.family !== family) return false;
      if (!needle) return true;
      return (
        p.model.toLowerCase().includes(needle) ||
        p.tagline.includes(q.trim()) ||
        String(p.year).includes(needle)
      );
    });
    return sortDesc ? out.slice().reverse() : out;
  }, [all, q, era, family, sortDesc]);

  const grid = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.05 });

  const toggleCompare = (id: string) =>
    setCompare((c) =>
      c.includes(id) ? c.filter((x) => x !== id) : c.length < 2 ? [...c, id] : [c[1], id]);

  return (
    <section className="py-10">
      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">موزه محصولات</h1>
      <p className="mt-3 max-w-2xl text-tn-muted">
        {toFa(all.length)} مدل از {toFa(1982)} تا امروز. هر مدل سیلوئت اختصاصی،
        مشخصات با منبع و حرکت امضایی خودش را دارد. دو مدل را انتخاب کنید تا کنار هم ببینید.
      </p>

      {/* بازی سایه‌ها */}
      {gamePool.length >= 4 && (
        <details className="mt-8 rounded-card border border-tn-line bg-tn-panel/40">
          <summary className="cursor-pointer p-5 font-bold">
            بازی: این گوشی را از روی سایه‌اش بشناس
          </summary>
          <div className="px-5 pb-5"><SilhouetteGame pool={gamePool} /></div>
        </details>
      )}

      {/* جست‌وجو */}
      <div className="mt-8">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو: نام مدل، سال یا ویژگی"
          className="w-full rounded-pill border border-tn-line bg-tn-panel px-6 py-3
                     text-tn-text outline-none placeholder:text-tn-muted
                     focus:border-tn-cyan focus:ring-4 focus:ring-tn-cyan/20"
        />
      </div>

      {/* فیلتر دوره */}
      <div className="mt-5 flex flex-wrap gap-2">
        <Chip label="همه دوره‌ها" active={!era} onClick={() => setEra(null)} />
        {eras.map((e) => (
          <Chip key={e.id} label={e.title} active={era === e.id}
                onClick={() => setEra(era === e.id ? null : e.id)} />
        ))}
      </div>

      {/* فیلتر خانواده */}
      <div className="mt-3 flex flex-wrap gap-2">
        <Chip label="همه خانواده‌ها" active={!family} onClick={() => setFamily(null)} />
        {FAMILIES.map((f) => (
          <Chip key={f.id} label={f.label} active={family === f.id}
                onClick={() => setFamily(family === f.id ? null : f.id)} />
        ))}
      </div>

      {/* نوار نتیجه */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-tn-muted">
        <span>{toFa(list.length)} مدل</span>
        <button onClick={() => setSortDesc((v) => !v)} className="hover:text-tn-text">
          مرتب‌سازی: {sortDesc ? 'جدید به قدیم' : 'قدیم به جدید'}
        </button>
      </div>

      {/* گرید */}
      <div ref={grid} className="mt-6 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <div key={p.id} data-reveal className="relative">
            <ProductCard product={p} />
            <button
              type="button"
              onClick={() => toggleCompare(p.id)}
              aria-pressed={compare.includes(p.id)}
              className={'absolute left-3 top-3 rounded-pill border px-3 py-1 text-[11px] transition '
                + (compare.includes(p.id)
                  ? 'border-tn-cyan bg-tn-cyan/15 text-tn-cyan'
                  : 'border-tn-line text-tn-muted hover:text-tn-text')}
            >
              {compare.includes(p.id) ? 'انتخاب‌شده' : 'مقایسه'}
            </button>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <p className="mt-16 text-center text-tn-muted">
          مدلی با این فیلترها پیدا نشد. فیلترها را بردارید یا عبارت دیگری جست‌وجو کنید.
        </p>
      )}

      {/* نوار شناور مقایسه */}
      {compare.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-tn-line bg-tn-ink/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
            <span className="text-sm text-tn-muted">
              {toFa(compare.length)} از ۲ مدل انتخاب شده
            </span>
            <div className="flex gap-2">
              <button onClick={() => setCompare([])}
                      className="rounded-pill border border-tn-line px-4 py-1.5 text-sm text-tn-muted">
                پاک کردن
              </button>
              <Button onClick={() => nav(`/compare?a=${compare[0]}&b=${compare[1] ?? ''}`)}>
                مقایسه کن
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
