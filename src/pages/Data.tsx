import { useMemo, useState } from 'react';
import { metrics } from '@/data/metrics';
import { eras } from '@/data/eras';
import { MetricChart } from '@/components/charts/MetricChart';
import { ThreePivotsInfographic } from '@/components/data/ThreePivotsInfographic';
import { Chip } from '@/components/ui/Chip';
import { useReveal } from '@/hooks/useReveal';
import { UNIT_LABEL, UNIT_BADGE } from '@/utils/units';
import { toFa } from '@/utils/digits';
import type { MetricPoint } from '@/data/types';

const UNITS: MetricPoint['unit'][] = ['EUR_bn', 'USD_bn', 'EUR_m', 'percent', 'people'];

export default function Data() {
  const [era, setEra] = useState<string | null>(null);
  const [unit, setUnit] = useState<MetricPoint['unit'] | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const list = useMemo(() =>
    metrics.filter((m) => {
      if (era && m.era !== era) return false;
      if (unit && !m.points.some((p) => p.unit === unit)) return false;
      if (verifiedOnly && m.points.some((p) => p.confidence === 'low' || p.confidence === 'unverified')) return false;
      return true;
    }),
  [era, unit, verifiedOnly]);

  const grid = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.08 });

  return (
    <section className="py-10">
      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">داده‌ها</h1>
      <p className="mt-3 max-w-2xl text-tn-muted">
        همه‌ی نمودارهای این سایت در یک صفحه. هر نمودار واحدش، سطح اطمینانش، منابعش و یادداشت احتیاطش را خودش با خودش دارد.
      </p>

      {/* اینفوگرافیک جمع‌بندی */}
      <div data-reveal className="mt-8">
        <ThreePivotsInfographic />
      </div>

      {/* فیلتر دوره */}
      <h2 className="mt-14 mb-3 text-lg font-bold">فیلتر دوره</h2>
      <div className="flex flex-wrap gap-2">
        <Chip label="همه" active={!era} onClick={() => setEra(null)} />
        {eras.map((e) => (
          <Chip key={e.id} label={e.title} active={era === e.id}
                onClick={() => setEra(era === e.id ? null : e.id)} />
        ))}
      </div>

      {/* فیلتر واحد */}
      <h2 className="mt-6 mb-3 text-lg font-bold">فیلتر واحد</h2>
      <div className="flex flex-wrap gap-2">
        <Chip label="همه" active={!unit} onClick={() => setUnit(null)} />
        {UNITS.map((u) => (
          <Chip key={u} label={`${UNIT_BADGE[u]} — ${UNIT_LABEL[u]}`}
                active={unit === u}
                onClick={() => setUnit(unit === u ? null : u)} />
        ))}
      </div>

      {/* سوییچ تأییدشده */}
      <label className="mt-6 flex items-center gap-2 text-sm text-tn-muted">
        <input type="checkbox" checked={verifiedOnly}
               onChange={(e) => setVerifiedOnly(e.target.checked)}
               className="accent-tn-cyan" />
        فقط سری‌هایی که همه‌ی نقاطشان تأیید شده‌اند
      </label>

      {/* شمارش */}
      <div className="mt-6 text-sm text-tn-muted">
        {toFa(list.length)} نمودار از {toFa(metrics.length)}
      </div>

      {/* گرید نمودارها */}
      <div ref={grid} className="mt-4 grid gap-6 lg:grid-cols-2">
        {list.map((m) => (
          <div key={m.id} data-reveal>
            <MetricChart series={m} />
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <p className="mt-16 text-center text-tn-muted">
          با این فیلترها نمودار مطابقی نیست. فیلترها را بردارید یا تغییر دهید.
        </p>
      )}

      {/* قاعده‌ی واحد پول — صریح به کاربر گفته می‌شود */}
      <aside className="mt-16 rounded-card border border-tn-line bg-tn-ink/40 p-6 text-sm text-tn-muted">
        <h3 className="mb-2 font-bold text-tn-text">چرا یورو و دلار را روی یک محور نمی‌گذاریم؟</h3>
        <p>
          ارقام مالی تاریخی گاهی به یورو و گاهی به دلار نقل می‌شوند؛ تبدیل بدون ذکر نرخ گمراه‌کننده است
          و ممکن است اختلاف دوره را به حساب تغییر نرخ ارز بگذارد. در این سایت هر سری فقط یک واحد دارد.
          برای سری‌هایی که مقادیر واحدهای مختلف دارند (مثل نوکیای ۲۰۲۵: درآمد، سود، کارکنان) از «کارت آمار» استفاده می‌شود
          که هر مقدار واحد خودش را کنارش دارد و روی هیچ محور مشترکی نمی‌نشیند.
        </p>
      </aside>
    </section>
  );
}
