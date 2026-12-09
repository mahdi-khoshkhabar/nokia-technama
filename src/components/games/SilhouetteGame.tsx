import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PhoneSilhouette } from '@/components/products/PhoneSilhouette';
import { Button } from '@/components/ui/Button';
import type { Product } from '@/data/types';
import { toFa } from '@/utils/digits';

interface Round {
  answer: Product;
  options: Product[];
}

function buildRounds(pool: Product[], n = 5): Round[] {
  // فقط مدل‌هایی که سیلوئت‌هایشان به‌قدر کافی متفاوت است
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const picks = shuffled.slice(0, n);
  return picks.map((answer) => {
    const distractors = shuffled
      .filter((p) => p.id !== answer.id && p.silhouette !== answer.silhouette)
      .slice(0, 3);
    const options = [answer, ...distractors].sort(() => Math.random() - 0.5);
    return { answer, options };
  });
}

export function SilhouetteGame({ pool }: { pool: Product[] }) {
  const [rounds, setRounds] = useState<Round[]>(() => buildRounds(pool));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const round = rounds[i];
  const correct = picked === round?.answer.id;

  const choose = (id: string) => {
    if (picked) return;
    setPicked(id);
    if (id === round.answer.id) setScore((v) => v + 1);
  };

  const next = () => {
    if (i + 1 >= rounds.length) { setDone(true); return; }
    setI((v) => v + 1);
    setPicked(null);
  };

  const restart = () => {
    setRounds(buildRounds(pool));
    setI(0); setPicked(null); setScore(0); setDone(false);
  };

  const result = useMemo(() => {
    const pct = rounds.length ? score / rounds.length : 0;
    if (pct === 1) return 'بی‌نقص! انگار با این گوشی‌ها بزرگ شده‌ای.';
    if (pct >= 0.6) return 'خوب بود! بیشترشان را شناختی.';
    return 'اشکالی ندارد؛ موزه همین‌جاست تا دوباره نگاه کنی.';
  }, [score, rounds.length]);

  if (done) {
    return (
      <div className="my-10 rounded-card border border-tn-line bg-tn-panel p-8 text-center">
        <h3 className="text-2xl font-bold">
          {toFa(score)} از {toFa(rounds.length)}
        </h3>
        <p className="mt-2 text-tn-muted-strong">{result}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={restart}>دوباره بازی کن</Button>
          <Button to="/products" variant="secondary">رفتن به موزه</Button>
        </div>
      </div>
    );
  }

  if (!round) return null;

  return (
    <div className="my-10 rounded-card border border-tn-line bg-tn-panel p-6">
      <div className="mb-5 flex items-center justify-between text-sm text-tn-muted-strong">
        <span>کدام مدل است؟</span>
        <span className="latin">{toFa(i + 1)} / {toFa(rounds.length)}</span>
      </div>

      {/* سایه */}
      <div className="mx-auto flex h-48 items-center justify-center">
        <PhoneSilhouette
          type={round.answer.silhouette}
          color={picked ? 'var(--color-tn-cyan)' : '#060B1A'}
          className="h-44 drop-shadow-[0_0_1px_rgba(255,255,255,0.3)]"
        />
      </div>

      {/* گزینه‌ها */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {round.options.map((opt) => {
          const isAnswer = opt.id === round.answer.id;
          const isPicked = picked === opt.id;
          let cls = 'border-tn-line hover:border-tn-cyan/40';
          if (picked) {
            if (isAnswer) cls = 'border-conf-high bg-[rgba(52,211,153,0.1)]';
            else if (isPicked) cls = 'border-conf-low bg-[rgba(242,109,109,0.1)]';
            else cls = 'border-tn-line opacity-50';
          }
          return (
            <button key={opt.id} onClick={() => choose(opt.id)} disabled={!!picked}
              className={`latin rounded-xl border px-4 py-3 text-right transition ${cls}
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-tn-cyan`}>
              {opt.model}
              <span className="mr-2 text-xs text-tn-muted-strong">{toFa(opt.year)}</span>
            </button>
          );
        })}
      </div>

      {/* بازخورد */}
      {picked && (
        <div className="mt-5 rounded-xl border border-tn-line bg-tn-ink/40 p-4">
          <p className={correct ? 'text-conf-high' : 'text-conf-low'}>
            {correct ? 'درست!' : `جواب: ${round.answer.model}`}
          </p>
          <p className="mt-1 text-sm text-tn-muted-strong">{round.answer.significance}</p>
          <div className="mt-3 flex items-center justify-between">
            <Link to={`/products/${round.answer.id}`} className="text-sm text-tn-cyan hover:underline">
              دیدن این مدل در موزه ←
            </Link>
            <Button onClick={next}>
              {i + 1 >= rounds.length ? 'دیدن نتیجه' : 'بعدی'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
