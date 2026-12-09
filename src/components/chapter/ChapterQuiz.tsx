import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { EraId } from '@/data/types';
import { quizByEra } from '@/data/quizzes';
import { RefBadge } from '@/components/ui/RefBadge';
import { toFa } from '@/utils/digits';

export function ChapterQuiz({ era }: { era: EraId }) {
  const questions = quizByEra(era);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (questions.length === 0) return null;

  const answered = Object.keys(answers).length;
  const correct = questions.filter((q) => {
    const idx = answers[q.id];
    return idx !== undefined && q.options[idx].correct;
  }).length;

  return (
    <section className="mt-16 rounded-card border border-tn-line bg-tn-panel/50 p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold">چقدر یادت ماند؟</h2>
        {answered > 0 && (
          <span className="latin text-sm text-tn-muted-strong">
            {toFa(correct)} / {toFa(questions.length)}
          </span>
        )}
      </div>

      <div className="space-y-6">
        {questions.map((q, qi) => {
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          return (
            <div key={q.id}>
              <h3 className="mb-3 font-bold">
                {toFa(qi + 1)}. {q.question}
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  let cls = 'border-tn-line hover:border-tn-cyan/40';
                  if (isAnswered) {
                    if (opt.correct) cls = 'border-conf-high bg-[rgba(52,211,153,0.1)]';
                    else if (chosen === oi) cls = 'border-conf-low bg-[rgba(242,109,109,0.1)]';
                    else cls = 'border-tn-line opacity-50';
                  }
                  return (
                    <button key={oi}
                      onClick={() => !isAnswered && setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      disabled={isAnswered}
                      className={`rounded-xl border px-4 py-2.5 text-right text-sm transition ${cls}
                                  focus:outline-none focus-visible:ring-2 focus-visible:ring-tn-cyan`}>
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-3 rounded-xl border border-tn-line bg-tn-ink/40 p-4 text-sm">
                  <p className="text-tn-text">{q.explain} <RefBadge ids={q.sourceIds} /></p>
                  <Link to={q.href} className="mt-2 inline-block text-tn-cyan hover:underline">
                    {q.hrefLabel} ←
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {answered === questions.length && (
        <p className="mt-6 text-center text-sm text-tn-muted-strong">
          هر گزینه، چه درست چه غلط، به بخشی از سایت لینک دارد که جوابش آنجاست. این آزمون نمره نمی‌دهد؛ فقط کمک می‌کند بهتر یادت بماند.
        </p>
      )}
    </section>
  );
}
