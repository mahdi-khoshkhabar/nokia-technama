import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getPeople } from '@/data/getters';
import { eras, eraById } from '@/data/eras';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { useReveal } from '@/hooks/useReveal';
import { toFa } from '@/utils/digits';
import { assetUrl } from '@/lib/asset';

const T0 = 1865;
const T1 = 2026;
const span = T1 - T0;
const pct = (y: number) => ((y - T0) / span) * 100;

/** سال عددی از '1977' یا '2010-09'؛ برای 'now' سال جاری */
function yearOf(v: string | undefined, fallback: number): number {
  if (!v || v === 'unknown') return fallback;
  if (v === 'now') return T1;
  const n = Number(v.slice(0, 4));
  return Number.isNaN(n) ? fallback : n;
}

export default function People() {
  const people = getPeople();
  const list = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.06 });

  const rows = useMemo(() =>
    people.map((p) => {
      const firstEra = eraById(p.era[0] ?? 'paper');
      const lastEra = eraById(p.era[p.era.length - 1] ?? 'paper');
      const eraStart = firstEra.range[0];
      const eraEnd = lastEra.range[1] === 'now' ? T1 : (lastEra.range[1] as number);

      const hasTenure =
        !!p.tenure && p.tenure[0] !== 'unknown' && p.tenure[1] !== 'unknown';

      const start = hasTenure ? yearOf(p.tenure![0], eraStart) : eraStart;
      const end = hasTenure ? yearOf(p.tenure![1], eraEnd) : eraEnd;

      return { p, start, end, hasTenure, accent: firstEra.palette.accent };
    }).sort((a, b) => a.start - b.start),
  [people]);

  return (
    <section className="py-10">
      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">آدم‌ها</h1>
      <p className="mt-3 max-w-2xl text-tn-muted">
        {toFa(people.length)} نفر که مسیر این شرکت را عوض کردند، روی خط زمان ۱۶۰ ساله.
        نوار پررنگ یعنی دوره‌ی مسئولیت تأییدشده؛ نوار راه‌راه یعنی فقط دوره‌ی تاریخی حضورش را می‌دانیم.
      </p>

      {/* محور سال */}
      <div className="mt-10 relative h-8 border-b border-tn-line">
        {eras.map((e) => (
          <span key={e.id}
            className="latin absolute -translate-x-1/2 text-[11px] text-tn-muted"
            style={{ right: `${pct(e.range[0])}%` }}>
            {toFa(e.range[0])}
          </span>
        ))}
      </div>

      {/* ردیف‌ها */}
      <div ref={list} className="mt-4 space-y-3">
        {rows.map(({ p, start, end, hasTenure, accent }) => {
          const right = pct(start);
          const width = Math.max(pct(end) - pct(start), 2.5);
          return (
            <Link key={p.id} to={`/people/${p.id}`} data-reveal className="block">
              <div className="group rounded-card border border-tn-line bg-tn-panel p-4
                              transition hover:border-tn-cyan/40">
                <div className="flex items-center gap-3">
                  {p.portrait && (
                    <img
                      src={assetUrl(p.portrait.src)}
                      alt={p.portrait.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-12 w-12 shrink-0 rounded-full border border-tn-line object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold">
                      {p.nameFa}
                      <span className="latin mr-2 text-sm text-tn-muted">{p.name}</span>
                    </h3>
                    <span className="text-xs text-tn-muted">{p.roleFa}</span>
                  </div>
                </div>

                {/* نوار زمانی */}
                <div className="relative mt-3 h-2.5 rounded-pill bg-tn-ink/60">
                  <span
                    className="absolute top-0 h-full rounded-pill transition-all"
                    style={{
                      right: `${right}%`,
                      width: `${width}%`,
                      background: hasTenure
                        ? accent
                        : `repeating-linear-gradient(45deg, ${accent} 0 4px, transparent 4px 8px)`,
                      opacity: hasTenure ? 0.9 : 0.5,
                    }}
                  />
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <ConfidenceBadge level={p.confidence} />
                  {p.portrait && (
                    <span className="text-[10px] text-tn-muted">
                      عکس: {p.portrait.author}
                      {' — '}
                      <span className="latin">{p.portrait.license}</span>
                    </span>
                  )}
                  {!hasTenure && (
                    <span className="text-[11px] text-tn-muted">دوره‌ی مسئولیت تأییدنشده</span>
                  )}
                  {p.openQuestions && p.openQuestions.length > 0 && (
                    <span className="text-[11px] text-tn-muted">
                      {toFa(p.openQuestions.length)} مورد تأییدنشده
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
