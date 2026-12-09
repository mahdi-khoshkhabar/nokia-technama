import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getProducts, getProductById } from '@/data/getters';
import { PhoneSilhouette } from '@/components/products/PhoneSilhouette';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { RefBadge } from '@/components/ui/RefBadge';
import { eraById } from '@/data/eras';
import { toFa } from '@/utils/digits';
import { Seo } from '@/components/seo/Seo';

export default function Compare() {
  const [params, setParams] = useSearchParams();
  const all = getProducts();
  const a = getProductById(params.get('a') ?? '');
  const b = getProductById(params.get('b') ?? '');

  const rows = useMemo(() => {
    const keys = new Set<string>([
      ...Object.keys(a?.specs ?? {}),
      ...Object.keys(b?.specs ?? {}),
    ]);
    return [...keys];
  }, [a, b]);

  const pick = (side: 'a' | 'b', id: string) => {
    const next = new URLSearchParams(params);
    next.set(side, id);
    setParams(next);
  };

  return (
    <section className="py-10">
      <Seo title="مقایسه دو مدل" description="دو مدل نوکیا را از نظر مشخصات و جایگاه تاریخی کنار هم ببینید."
           path="/compare" type="website" />
      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">مقایسه دو مدل</h1>
      <p className="mt-3 max-w-2xl text-tn-muted">
        دو مدل را انتخاب کنید تا مشخصات و جایگاه تاریخی‌شان را کنار هم ببینید.
        سطرهایی که با هم فرق دارند رنگی می‌شوند.
      </p>

      {/* انتخابگرها */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {(['a', 'b'] as const).map((side) => (
          <select
            key={side}
            value={params.get(side) ?? ''}
            onChange={(e) => pick(side, e.target.value)}
            className="latin w-full rounded-pill border border-tn-line bg-tn-panel px-5 py-3
                       text-tn-text outline-none focus:border-tn-cyan"
          >
            <option value="">انتخاب مدل {side === 'a' ? 'اول' : 'دوم'}</option>
            {all.map((p) => (
              <option key={p.id} value={p.id}>{p.model} — {p.year}</option>
            ))}
          </select>
        ))}
      </div>

      {!a || !b ? (
        <p className="mt-16 text-center text-tn-muted">دو مدل را انتخاب کنید.</p>
      ) : (
        <>
          {/* سر ستون‌ها */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[a, b].map((p) => {
              const era = eraById(p.era);
              return (
                <div key={p.id} className="rounded-card border border-tn-line bg-tn-panel p-6 text-center">
                  <PhoneSilhouette type={p.silhouette} color={era.palette.accent} className="mx-auto h-36" />
                  <Link to={`/products/${p.id}`} className="latin mt-4 block text-xl font-bold hover:text-tn-cyan">
                    {p.model}
                  </Link>
                  <div className="latin text-sm" style={{ color: era.palette.accent }}>{toFa(p.year)}</div>
                  <p className="mt-2 text-xs text-tn-muted">{p.tagline}</p>
                  <div className="mt-3 flex justify-center"><ConfidenceBadge level={p.confidence} /></div>
                </div>
              );
            })}
          </div>

          {/* ماتریس مشخصات */}
          <div className="mt-8 overflow-hidden rounded-card border border-tn-line">
            <Row label="سال" va={toFa(a.year)} vb={toFa(b.year)} />
            <Row label="دوره" va={eraById(a.era).title} vb={eraById(b.era).title} />
            <Row label="خانواده" va={a.family} vb={b.family} />
            <Row label="سیستم‌عامل" va={a.os ?? '—'} vb={b.os ?? '—'} />
            <Row label="فروش جهانی"
                 va={a.unitsSold?.value ?? 'ثبت‌نشده'}
                 vb={b.unitsSold?.value ?? 'ثبت‌نشده'} />
            {rows.map((k) => (
              <Row key={k} label={k} va={a.specs?.[k] ?? '—'} vb={b.specs?.[k] ?? '—'} />
            ))}
          </div>

          {/* اثر تاریخی کنار هم */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[a, b].map((p) => (
              <div key={p.id} className="rounded-card border border-tn-line bg-tn-panel p-6">
                <h3 className="latin font-bold">{p.model}</h3>
                <p className="mt-2 text-sm text-tn-muted">{p.significance}</p>
                <div className="mt-3"><RefBadge ids={p.sourceIds} /></div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-tn-muted">
            این مقایسه برنده اعلام نمی‌کند. هدفش نشان دادن فاصله‌ی فنی و تاریخی دو نسل است.
            سلول‌های «—» یعنی آن مشخصه برای این مدل هنوز منبع تأییدشده ندارد.
          </p>
        </>
      )}
    </section>
  );
}

function Row({ label, va, vb }: { label: string; va: string; vb: string }) {
  const diff = va !== vb;
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-tn-line
                    bg-tn-panel px-5 py-3 last:border-b-0">
      <span className="latin text-sm" style={{ color: diff ? 'var(--era-accent)' : undefined }}>{va}</span>
      <span className="text-center text-xs text-tn-muted">{label}</span>
      <span className="latin text-right text-sm" style={{ color: diff ? 'var(--era-accent)' : undefined }}>{vb}</span>
    </div>
  );
}
