import { Link } from 'react-router-dom';
import { summaryBeats } from '@/data/summary';
import { eraById } from '@/data/eras';
import { getTimeline } from '@/data/getters';
import { Seo } from '@/components/seo/Seo';
import { Button } from '@/components/ui/Button';
import { ShareCardButton } from '@/components/share/ShareCardButton';
import { useReveal } from '@/hooks/useReveal';
import { toFa } from '@/utils/digits';

export default function Summary() {
  const list = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.1 });
  const all = getTimeline();

  return (
    <section className="py-10">
      <Seo
        title="خلاصه‌ی دو دقیقه‌ای"
        description="کل داستان نوکیا در هفت رویداد کلیدی و دو دقیقه، برای کسی که وقت ندارد."
        path="/summary"
        type="website"
      />

      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">کل داستان در دو دقیقه</h1>
      <p className="mt-3 max-w-2xl text-tn-muted-strong">
        وقت نداری؟ این هفت نقطه ستون فقرات ۱۶۰ سال تاریخ نوکیاست. هر کدام لینک به فصل کاملش دارد.
      </p>

      {/* مسیر عمودی */}
      <div ref={list} className="relative mt-12 pr-6">
        <div className="absolute right-[7px] top-2 bottom-2 w-px bg-tn-line" />
        <ol className="space-y-8">
          {summaryBeats.map((b) => {
            const era = eraById(b.era);
            const exists = all.some((e) => e.id === b.eventId);
            return (
              <li key={b.eventId} data-reveal className="relative">
                <span className="absolute right-[-1.4rem] top-1 h-3.5 w-3.5 rounded-full border-2"
                      style={{ borderColor: era.palette.accent, background: 'var(--era-base)' }} />
                <div className="latin text-sm" style={{ color: era.palette.accent }}>
                  {toFa(b.year)}
                </div>
                <h2 className="mt-1 text-xl font-bold leading-snug">{b.headline}</h2>
                <Link to={`/chapter/${b.era}`}
                      className="mt-1 inline-block text-sm text-tn-cyan hover:underline">
                  فصل «{era.title}» ←
                </Link>
                {!exists && (
                  <p className="mt-1 text-xs text-tn-muted-strong">
                    (این رویداد در نسخه‌ی فعلی هنوز تأیید نهایی نشده است)
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* نتیجه‌ی یک‌خطی */}
      <div className="mt-14 rounded-card border-r-4 border-tn-amber bg-tn-panel/50 p-6">
        <h2 className="mb-2 text-lg font-bold">اگر فقط یک چیز را به یاد بسپاری</h2>
        <p className="text-tn-text/90">
          نوکیا سه بار کسب‌وکار اصلی‌اش را عوض کرد: از کاغذ به الکترونیک، از الکترونیک به گوشی،
          و از گوشی به زیرساخت شبکه. بقای ۱۶۰ ساله‌اش محصول همین بازتعریف‌های پیاپی است.
        </p>
      </div>

      {/* دعوت به ادامه */}
      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/chapter/paper">حالا کامل بخوان؛ از اول</Button>
        <Button to="/watch" variant="watch">تماشای مستند</Button>
        <ShareCardButton
          filename="technama-nokia-summary"
          input={{
            kicker: 'خلاصه‌ی دو دقیقه‌ای',
            title: 'نوکیا: از کاغذ تا شبکه',
            subtitle: 'سه بار تغییر کسب‌وکار اصلی در ۱۶۰ سال',
            accent: '#4F8BFF',
          }}
        />
      </div>
    </section>
  );
}
