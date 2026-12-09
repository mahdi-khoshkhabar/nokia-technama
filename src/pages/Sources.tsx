import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { sources } from '@/data/sources';
import { usageById } from '@/data/sourceUsage';
import { Chip } from '@/components/ui/Chip';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { Seo } from '@/components/seo/Seo';
import { useReveal } from '@/hooks/useReveal';
import { toFa } from '@/utils/digits';
import type { SourceType, Confidence } from '@/data/types';

const TYPE_LABEL: Record<SourceType, string> = {
  official: 'رسمی شرکت',
  financial: 'گزارش مالی',
  academic: 'دانشگاهی',
  press: 'رسانه',
  reference: 'دانشنامه و مرجع',
  'company-claim': 'ادعای شرکت',
  technama: 'محتوای تک‌نما',
};

const CONF_LABEL: Record<Confidence, string> = {
  high: 'تأییدشده', medium: 'منبع معتبر', low: 'نیازمند بررسی', unverified: 'تأییدنشده',
};

export default function Sources() {
  const [type, setType] = useState<SourceType | null>(null);
  const [conf, setConf] = useState<Confidence | null>(null);
  const list = useReveal<HTMLOListElement>({ selector: '[data-reveal]', stagger: 0.05 });

  const rows = useMemo(() =>
    sources
      .map((s) => ({ s, u: usageById(s.id) }))
      .filter(({ s, u }) => {
        if (type && s.type !== type) return false;
        if (conf && u?.topConfidence !== conf) return false;
        return true;
      })
      .sort((a, b) => (b.u?.count ?? 0) - (a.u?.count ?? 0)),
  [type, conf]);

  const unused = sources.filter((s) => (usageById(s.id)?.count ?? 0) === 0);

  return (
    <section className="py-10">
      <Seo
        title="منابع"
        description="همه‌ی منابعی که روایت تعاملی تاریخ نوکیا بر آن‌ها استوار است، با نوع منبع، تاریخ دسترسی و فهرست جاهایی که در سایت استفاده شده‌اند."
        path="/sources"
      />

      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">منابع</h1>
      <p className="mt-3 max-w-2xl text-tn-muted">
        هر عدد، تاریخ و نقل‌قول این سایت به یکی از منابع زیر وصل است. برای هر منبع می‌بینید
        دقیقاً کجای سایت استفاده شده و بالاترین سطح اطمینانی که پشتیبانی می‌کند چیست.
      </p>

      <h2 className="mt-10 mb-3 text-lg font-bold">نوع منبع</h2>
      <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر نوع منبع">
        <Chip label="همه" active={!type} onClick={() => setType(null)} />
        {(Object.keys(TYPE_LABEL) as SourceType[]).map((t) => (
          <Chip key={t} label={TYPE_LABEL[t]} active={type === t}
                onClick={() => setType(type === t ? null : t)} />
        ))}
      </div>

      <h2 className="mt-6 mb-3 text-lg font-bold">سطح اطمینانی که پشتیبانی می‌کند</h2>
      <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر سطح اطمینان">
        <Chip label="همه" active={!conf} onClick={() => setConf(null)} />
        {(Object.keys(CONF_LABEL) as Confidence[]).map((c) => (
          <Chip key={c} label={CONF_LABEL[c]} active={conf === c}
                onClick={() => setConf(conf === c ? null : c)} />
        ))}
      </div>

      <p className="mt-6 text-sm text-tn-muted" aria-live="polite">
        {toFa(rows.length)} منبع از {toFa(sources.length)}
      </p>

      <ol ref={list} className="mt-4 space-y-4">
        {rows.map(({ s, u }, i) => (
          <li key={s.id} id={s.id} data-reveal
              className="rounded-card border border-tn-line bg-tn-panel p-5 scroll-mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="min-w-0">
                <span className="latin text-sm text-tn-muted">[{toFa(i + 1)}]</span>{' '}
                <a href={s.url} target="_blank" rel="noreferrer"
                   className="latin font-bold text-tn-cyan hover:underline">
                  {s.title}
                </a>
                <span className="latin mr-2 text-sm text-tn-muted">— {s.publisher}</span>
              </h3>
              <div className="flex items-center gap-2">
                <span className="rounded-pill border border-tn-line px-3 py-0.5 text-[11px] text-tn-muted">
                  {TYPE_LABEL[s.type]}
                </span>
                {u && <ConfidenceBadge level={u.topConfidence} />}
              </div>
            </div>

            {s.note && <p className="mt-2 text-sm text-tn-muted">{s.note}</p>}

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-tn-muted">
              <span>تاریخ دسترسی: <span className="latin">{toFa(s.accessedAt)}</span></span>
              <span>{toFa(u?.count ?? 0)} ارجاع در سایت</span>
            </div>

            {u && u.refs.length > 0 && (
              <details className="mt-3">
                <summary className="cursor-pointer text-xs text-tn-muted hover:text-tn-cyan">
                  استفاده‌شده در {toFa(u.refs.length)} جا
                </summary>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {u.refs.map((r, j) => (
                    <li key={j}>
                      <Link to={r.href}
                        className="rounded-pill border border-tn-line px-3 py-1 text-[11px]
                                   text-tn-muted hover:border-tn-cyan/40 hover:text-tn-text">
                        {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ol>

      {unused.length > 0 && (
        <aside className="mt-12 rounded-card border border-tn-line bg-tn-ink/40 p-5 text-sm text-tn-muted">
          <h2 className="mb-2 font-bold text-tn-text">منابع ثبت‌شده‌ای که هنوز استفاده نشده‌اند</h2>
          <p>
            {unused.map((s) => s.title).join('، ')} — این‌ها برای تأییدهای آینده ثبت شده‌اند
            ولی هنوز هیچ ادعایی در سایت به آن‌ها تکیه نمی‌کند.
          </p>
        </aside>
      )}

      <aside className="mt-8 rounded-card border border-tn-line bg-tn-ink/40 p-5 text-sm text-tn-muted">
        <h2 className="mb-2 font-bold text-tn-text">منابعی که هنوز نداریم</h2>
        <p>
          گزارش‌های سالانه نوکیا، بیانیه‌های رسمی معامله ۲۰۱۳ و ۲۰۱۴، و قرارداد مجوز برند با HMD
          هنوز ثبت نشده‌اند. تا رسیدنشان، رویدادها و ارقام وابسته به آن‌ها در سایت «تأییدنشده»
          علامت خورده‌اند و در نسخه منتشرشده نمایش داده نمی‌شوند.
        </p>
      </aside>
    </section>
  );
}
