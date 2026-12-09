import { useEffect, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { getProductById, getProducts } from '@/data/getters';
import { assetUrl } from '@/lib/asset';
import { eraById } from '@/data/eras';
import { useEra } from '@/providers/EraProvider';
import { ProductMotionScene } from '@/components/products/ProductMotionScene';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { RefBadge } from '@/components/ui/RefBadge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useReveal } from '@/hooks/useReveal';
import { toFa } from '@/utils/digits';
import { Seo } from '@/components/seo/Seo';
import { Chip } from '@/components/ui/Chip';
import { LicensedImage } from '@/components/media/LicensedImage';

export default function ProductDetail() {
  const { slug } = useParams();
  const { setEra } = useEra();
  const p = slug ? getProductById(slug) : undefined;

  useEffect(() => { if (p) setEra(p.era); }, [p, setEra]);
  const body = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.07 });
  const [view, setView] = useState<'motion' | 'photo'>('motion');

  if (!p) return <Navigate to="/products" replace />;

  const era = eraById(p.era);
  const siblings = getProducts().filter((x) => x.era === p.era && x.id !== p.id).slice(0, 4);

  return (
    <article className="py-10">
      <Seo
        title={p.model}
        description={`${p.model} (${p.year}): ${p.tagline} — ${p.significance.slice(0, 110)}`}
        path={`/products/${p.id}`}
        image={assetUrl(p.image?.src)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.model,
          description: p.tagline,
          brand: { '@type': 'Brand', name: 'Nokia' },
          releaseDate: String(p.year),
        }}
      />
      <Link to="/products" className="text-sm text-tn-muted hover:text-tn-text">→ بازگشت به موزه</Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {/* ستون بصری: سیلوئت و حرکت، یا عکس واقعی وقتی ثبت شده باشد */}
        <div>
          {p.image && (
            <div className="mb-4 flex justify-center gap-2">
              <Chip label="سیلوئت و حرکت" active={view === 'motion'} onClick={() => setView('motion')} />
              <Chip label="عکس واقعی" active={view === 'photo'} onClick={() => setView('photo')} />
            </div>
          )}

          {view === 'photo' && p.image
            ? <LicensedImage image={p.image} fallbackLabel={p.model} className="w-full" />
            : <ProductMotionScene product={p} />}
        </div>

        {/* ستون متن */}
        <div>
          <div className="chapter-rule mb-4" />
          <div className="latin text-sm" style={{ color: era.palette.accent }}>
            {toFa(p.year)} — {era.title}
          </div>
          <h1 className="latin mt-1 text-4xl font-extrabold">{p.model}</h1>
          <p className="mt-2 text-lg text-tn-text/90">{p.tagline}</p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ConfidenceBadge level={p.confidence} />
            <RefBadge ids={p.sourceIds} />
          </div>

          <h2 className="mt-8 text-lg font-bold">اثر تاریخی</h2>
          <p className="mt-2 text-tn-muted">{p.significance}</p>

          {p.unitsSold && (
            <div className="mt-6 rounded-card border-r-4 bg-tn-panel/50 p-5"
                 style={{ borderColor: era.palette.accent }}>
              <div className="text-sm text-tn-muted">فروش جهانی</div>
              <div className="mt-1 text-3xl font-black" style={{ color: era.palette.accent }}>
                {p.unitsSold.value} <RefBadge ids={p.unitsSold.sourceIds} />
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to={`/chapter/${p.era}`} variant="secondary">فصل «{era.title}» ←</Button>
            <Button to={`/compare?a=${p.id}`} variant="secondary">مقایسه با مدل دیگر</Button>
          </div>
        </div>
      </div>

      <div ref={body}>
        {/* مشخصات */}
        {p.specs && (
          <section data-reveal className="mt-16">
            <h2 className="mb-5 text-2xl font-bold">مشخصات</h2>
            <dl className="grid gap-px overflow-hidden rounded-card border border-tn-line
                           bg-tn-line md:grid-cols-2">
              {Object.entries(p.specs).map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 bg-tn-panel px-5 py-3">
                  <dt className="text-sm text-tn-muted">{k}</dt>
                  <dd className="latin text-sm font-medium text-tn-text">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-tn-muted">
              مشخصات بر اساس منابع فهرست‌شده است. اگر خطایی دیدید، از صفحه‌ی «درباره» گزارش بدهید.
            </p>
          </section>
        )}

        {/* هم‌دوره‌ها */}
        {siblings.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-5 text-2xl font-bold">هم‌دوره‌های این مدل</h2>
            <div className="grid gap-4 md:grid-cols-4">
              {siblings.map((s) => (
                <Link key={s.id} to={`/products/${s.id}`} data-reveal>
                  <Card>
                    <div className="latin text-xs text-tn-muted">{toFa(s.year)}</div>
                    <h3 className="latin mt-1 font-bold">{s.model}</h3>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
