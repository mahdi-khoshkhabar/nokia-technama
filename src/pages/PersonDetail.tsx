import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { getPersonById, getPeople } from '@/data/getters';
import { assetUrl } from '@/lib/asset';
import { eraById } from '@/data/eras';
import { useEra } from '@/providers/EraProvider';
import { ConnectionGraph } from '@/components/people/ConnectionGraph';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { RefBadge } from '@/components/ui/RefBadge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LicensedImage } from '@/components/media/LicensedImage';
import { useReveal } from '@/hooks/useReveal';
import { Seo } from '@/components/seo/Seo';

export default function PersonDetail() {
  const { slug } = useParams();
  const { setEra } = useEra();
  const p = slug ? getPersonById(slug) : undefined;

  useEffect(() => { if (p?.era[0]) setEra(p.era[0]); }, [p, setEra]);
  const body = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.07 });

  if (!p) return <Navigate to="/people" replace />;

  const era = eraById(p.era[0] ?? 'paper');
  const others = getPeople().filter((x) => x.id !== p.id && x.era.some((e) => p.era.includes(e)));

  return (
    <article className="py-10">
      <Seo
        title={p.nameFa}
        description={`${p.nameFa} (${p.name}), ${p.roleFa}: ${p.summary.slice(0, 120)}`}
        path={`/people/${p.id}`}
        image={assetUrl(p.portrait?.src)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: p.name,
          alternateName: p.nameFa,
          jobTitle: p.role,
          description: p.summary,
        }}
      />
      <Link to="/people" className="text-sm text-tn-muted hover:text-tn-text">→ بازگشت به آدم‌ها</Link>

      <header className="mt-6 grid gap-8 md:grid-cols-[200px_1fr]">
        <LicensedImage
          image={p.portrait}
          fallbackLabel={p.nameFa}
          className="aspect-square w-full rounded-card"
        />

        <div>
          <div className="chapter-rule mb-4" />
          <div className="text-sm" style={{ color: era.palette.accent }}>{p.roleFa}</div>
          <h1 className="mt-1 text-4xl font-extrabold">{p.nameFa}</h1>
          <div className="latin mt-1 text-lg text-tn-muted">{p.name}</div>
          <div className="mt-4"><ConfidenceBadge level={p.confidence} /> <RefBadge ids={p.sourceIds} /></div>
          <p className="mt-5 max-w-2xl text-lg text-tn-text/90">{p.summary}</p>
        </div>
      </header>

      <div ref={body}>
        {/* تصمیم‌های کلیدی */}
        {p.decisions.length > 0 ? (
          <section className="mt-16">
            <h2 className="mb-5 text-2xl font-bold">تصمیم‌های کلیدی</h2>
            <ol className="space-y-4">
              {p.decisions.map((d, i) => (
                <li key={i} data-reveal>
                  <Card>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-bold">{d.title} <RefBadge ids={d.sourceIds} /></h3>
                      <span className="latin text-sm" style={{ color: era.palette.accent }}>{d.year}</span>
                    </div>
                    <p className="mt-2 text-tn-muted">{d.outcome}</p>
                    <div className="mt-3"><ConfidenceBadge level={d.confidence} /></div>
                  </Card>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <section data-reveal className="mt-16 rounded-card border border-dashed border-tn-line p-8 text-center text-sm text-tn-muted">
            هنوز هیچ تصمیمی با منبع تأییدشده به این فرد نسبت داده نشده است.
            این سایت ترجیح می‌دهد جای خالی را خالی بگذارد تا با حدس پر کند.
          </section>
        )}

        {/* اثر بر شرکت */}
        <section data-reveal className="mt-14 max-w-2xl rounded-card border-r-4 bg-tn-panel/50 p-6"
                 style={{ borderColor: era.palette.accent }}>
          <h2 className="mb-2 text-lg font-bold">اثر بر شرکت</h2>
          <p className="text-tn-text/90">{p.impact}</p>
        </section>

        {/* نقل‌قول‌ها */}
        {p.quotes && p.quotes.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-5 text-2xl font-bold">به زبان خودش</h2>
            {p.quotes.map((q, i) => (
              <blockquote key={i} data-reveal
                className="mb-4 rounded-card border border-tn-line bg-tn-panel p-6">
                <p className="text-lg leading-loose" title={q.original}>«{q.text}»</p>
                <footer className="mt-3 text-sm text-tn-muted">
                  {q.context} <RefBadge ids={q.sourceIds} />
                </footer>
              </blockquote>
            ))}
          </section>
        )}

        {/* گراف اتصال */}
        <section className="mt-16">
          <h2 className="mb-2 text-2xl font-bold">این فرد به چه چیزهایی وصل است؟</h2>
          <p className="mb-5 text-sm text-tn-muted">
            روی هر گره کلیک کنید تا به رویداد یا محصول مربوط بروید.
          </p>
          <div className="rounded-card border border-tn-line bg-tn-panel/40 p-4">
            <ConnectionGraph person={p} />
          </div>
        </section>

        {/* آنچه نمی‌دانیم */}
        {p.openQuestions && p.openQuestions.length > 0 && (
          <section data-reveal className="mt-14 rounded-card border border-tn-line bg-tn-ink/50 p-6">
            <h2 className="mb-3 text-lg font-bold">آنچه هنوز تأیید نکرده‌ایم</h2>
            <ul className="space-y-2 text-sm text-tn-muted">
              {p.openQuestions.map((q, i) => (
                <li key={i} className="flex gap-2">
                  <span style={{ color: 'var(--color-conf-low)' }}>•</span>{q}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-tn-muted">
              اگر منبع معتبری برای هرکدام می‌شناسید، از صفحه‌ی «درباره» برای ما بفرستید.
            </p>
          </section>
        )}

        {/* هم‌دوره‌ها */}
        {others.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-5 text-2xl font-bold">هم‌دوره‌های او</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {others.map((o) => (
                <Link key={o.id} to={`/people/${o.id}`} data-reveal>
                  <Card>
                    <h3 className="font-bold">{o.nameFa}</h3>
                    <p className="mt-1 text-xs text-tn-muted">{o.roleFa}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-16 flex flex-wrap gap-3">
          {p.era.map((e) => (
            <Button key={e} to={`/chapter/${e}`} variant="secondary">
              فصل «{eraById(e).title}» ←
            </Button>
          ))}
        </div>
      </div>
    </article>
  );
}
