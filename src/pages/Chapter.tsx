import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { eras, eraById } from '@/data/eras';
import { chapterByEra } from '@/data/chapters';
import { getEventsByEra, getPersonById, getProductById } from '@/data/getters';
import { useEra } from '@/providers/EraProvider';
import { useScrollScrub } from '@/hooks/useScrollScrub';
import { useReveal } from '@/hooks/useReveal';
import { ChapterHeading } from '@/components/ui/ChapterHeading';
import { ChapterTimeline } from '@/components/chapter/ChapterTimeline';
import { DocBar } from '@/components/chapter/DocBar';
import { Card } from '@/components/ui/Card';
import { RefBadge } from '@/components/ui/RefBadge';
import { Button } from '@/components/ui/Button';
import { toFa } from '@/utils/digits';
import { SignalScene } from '@/components/scenes/SignalScene';
import { PhoneWallScene } from '@/components/scenes/PhoneWallScene';
import { DualTimelineScene } from '@/components/scenes/DualTimelineScene';
import { NetworkGridScene } from '@/components/scenes/NetworkGridScene';
import { ChartFrame } from '@/components/charts/ChartFrame';
import { MetricChartBody } from '@/components/charts/MetricChart';
import { metricById } from '@/data/metrics';
import { ChapterQuiz } from '@/components/chapter/ChapterQuiz';
import { SnakeGame } from '@/components/games/SnakeGame';
import { Seo } from '@/components/seo/Seo';
import { getSources } from '@/data/getters';

function EraScene({ eraId }: { eraId: string }) {
  switch (eraId) {
    case 'signal': return <SignalScene />;
    case 'golden-age': return (
      <>
        <PhoneWallScene />
        <div className="rounded-card border border-tn-line bg-tn-panel/40 p-4 text-center text-sm text-tn-muted-strong">
          بازی‌ای که میلیاردها نفر اولین‌بار روی گوشی نوکیا تجربه‌اش کردند. خودتان امتحان کنید.
        </div>
        <SnakeGame />
      </>
    );
    case 'breaking-point': return <DualTimelineScene />;
    case 'network': return <NetworkGridScene />;
    default: return null;
  }
}

export default function Chapter() {
  const { slug } = useParams();
  const { setEra } = useEra();
  const era = eras.find((e) => e.id === slug);

  useEffect(() => { if (era) setEra(era.id); }, [era, setEra]);

  // صحنه سنگین: عدد سال بزرگ که با اسکرول عوض می‌شود
  const scene = useScrollScrub<HTMLDivElement>(({ root, tl }) => {
    const bigYear = root.querySelector('.big-year');
    tl.from(bigYear, { opacity: 0, scale: 1.3, duration: 1 })
      .to(bigYear, { opacity: 0.12, scale: 1, duration: 1 });
  });

  const extra = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.08 });

  if (!era) return <Navigate to="/" replace />;

  const content = chapterByEra(era.id);
  const metric = content.metricId ? metricById(content.metricId) : undefined;
  const events = getEventsByEra(era.id);
  const people = content.peopleIds.map(getPersonById).filter(Boolean);
  const products = content.productIds.map(getProductById).filter(Boolean);
  const idx = eras.findIndex((e) => e.id === era.id);
  const next = eras[idx + 1];

  return (
    <article className="py-6">
      <Seo
        title={content.lede.slice(0, 60)}
        description={`${era.title} (${eraById(era.id).subtitle}): ${content.lede}`}
        path={`/chapter/${era.id}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: era.title,
          description: content.lede,
          inLanguage: 'fa',
          publisher: { '@type': 'Organization', name: 'تک‌نما', url: 'https://www.youtube.com/@TechNamaFA' },
          about: { '@type': 'Organization', name: 'Nokia' },
          citation: content.sourceIds.map((id) => getSources([id])[0]?.url).filter(Boolean),
        }}
      />
      {/* ۱ و ۲: ورود + صحنه سنگین pin‌شده */}
      <section ref={scene} className="relative flex min-h-[70vh] flex-col justify-center overflow-hidden">
        <div className="big-year latin pointer-events-none absolute inset-0 flex items-center
                        justify-center text-[22vw] font-black leading-none"
             style={{ color: 'var(--era-accent)' }}>
          {toFa(eraById(era.id).range[0])}
        </div>
        <div className="relative z-10">
          <ChapterHeading year={eraById(era.id).range[0]} title={era.title} />
          <p className="max-w-xl text-sm" style={{ color: 'var(--era-accent)' }}>{content.kicker}</p>
          <p className="mt-4 max-w-2xl text-lg text-tn-text">{content.lede}</p>
        </div>
      </section>

      {/* صحنه‌ی امضایی این فصل */}
      <EraScene eraId={era.id} />

      {/* ۳: نوار همگام‌سازی با مستند */}
      <div className="mt-4"><DocBar era={era.id} /></div>

      {/* روایت اصلی */}
      <section className="mt-12 max-w-2xl space-y-5 text-lg leading-loose">
        {content.body.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      {/* چرا مهم است؟ */}
      <section className="mt-10 max-w-2xl rounded-card border-r-4 bg-tn-panel/50 p-6"
               style={{ borderColor: 'var(--era-accent)' }}>
        <h2 className="mb-2 text-lg font-bold">چرا این فصل مهم است؟</h2>
        <p className="text-tn-text/90">{content.whyItMatters}</p>
      </section>

      {/* ۴: تایم‌لاین تعاملی */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold">رویدادهای این فصل</h2>
        <ChapterTimeline events={events} />
      </section>

      <div ref={extra}>
        {/* ۵: آدم‌های این فصل */}
        {people.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-5 text-2xl font-bold">آدم‌های این فصل</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {people.map((p) => (
                <Link key={p!.id} to={`/people/${p!.id}`} data-reveal>
                  <Card>
                    <h3 className="font-bold">{p!.nameFa}
                      <span className="latin mr-2 text-sm text-tn-muted">{p!.name}</span>
                    </h3>
                    <p className="mt-1 text-sm text-tn-muted">{p!.role}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ۶: گوشی‌های این فصل */}
        {products.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-5 text-2xl font-bold">گوشی‌های این فصل</h2>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {products.map((pr) => (
                <Link key={pr!.id} to={`/products/${pr!.id}`} data-reveal
                      className="min-w-[220px]">
                  <Card>
                    <div className="latin text-sm text-tn-muted">{toFa(pr!.year)}</div>
                    <h3 className="latin mt-1 font-bold">{pr!.model}</h3>
                    <p className="mt-1 text-sm text-tn-muted">{pr!.tagline}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ۷: نمودار این فصل */}
        {metric && (
          <section data-reveal className="mt-16">
            <ChartFrame
              title={metric.title}
              takeaway={metric.takeaway}
              units={[...new Set(metric.points.map((point) => point.unit))]}
              confidence={metric.points.reduce((acc, point) => {
                const order = { unverified: 0, low: 1, medium: 2, high: 3 } as const;
                return order[point.confidence] < order[acc] ? point.confidence : acc;
              }, 'high' as typeof metric.points[number]['confidence'])}
              caveat={metric.caveat}
              sourceIds={[...new Set(metric.points.flatMap((point) => point.sourceIds))]}
              points={metric.points}
            >
              <MetricChartBody series={metric} />
            </ChartFrame>
          </section>
        )}

        {/* ۸: چیزی که در ویدیو نگفتیم */}
        <section className="mt-16">
          <h2 className="mb-5 text-2xl font-bold">چیزی که در ویدیو نگفتیم</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {content.notInVideo.map((n, i) => (
              <Card key={i} className="!bg-tn-ink/40">
                <h3 className="font-bold">{n.title} <RefBadge ids={n.sourceIds} /></h3>
                <p className="mt-2 text-tn-muted">{n.text}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* ۹: آزمون فصل */}
      <ChapterQuiz era={era.id} />

      {/* ۱۰: فصل بعد */}
      <section className="mt-20 flex items-center justify-between border-t border-tn-line pt-8">
        <Link to="/sources" className="text-sm text-tn-muted hover:text-tn-text">منابع این فصل ↙</Link>
        {next
          ? <Button to={`/chapter/${next.id}`}>فصل بعد: {next.title} ←</Button>
          : <Button to="/data">دیدن همه‌ی داده‌ها ←</Button>}
      </section>
    </article>
  );
}
