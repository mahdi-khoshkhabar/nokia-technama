import { useState } from 'react';
import { Seo } from '@/components/seo/Seo';
import { TechNamaLogo } from '@/components/brand/TechNamaLogo';
import { Button } from '@/components/ui/Button';
import { sources } from '@/data/sources';
import { timeline } from '@/data/timeline';
import { products } from '@/data/products';
import { people } from '@/data/people';
import { toFa } from '@/utils/digits';

const CONF_RULES = [
  { label: 'تأییدشده', color: 'var(--color-conf-high)',
    rule: 'منبع رسمی یا گزارش مالی، یا دو منبع مستقل معتبر که یکدیگر را تأیید می‌کنند.' },
  { label: 'منبع معتبر', color: 'var(--color-conf-medium)',
    rule: 'یک دانشنامه یا رسانه معتبر. بیشتر محتوای فعلی سایت در این سطح است.' },
  { label: 'نیازمند بررسی', color: 'var(--color-conf-low)',
    rule: 'منبع ثانویه با تناقض یا بدون جزئیات کافی. با احتیاط بخوانید.' },
  { label: 'تأییدنشده', color: 'var(--color-conf-unverified)',
    rule: 'در نسخه منتشرشده اصلاً نمایش داده نمی‌شود.' },
];

export default function About() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ page: '', problem: '', source: '' });

  const report =
    `گزارش خطا — سایت «نوکیا: از کاغذ تا شبکه»\n` +
    `صفحه یا بخش: ${form.page || '—'}\n` +
    `مشکل: ${form.problem || '—'}\n` +
    `منبع پیشنهادی: ${form.source || '—'}\n` +
    `آدرس صفحه: ${typeof window !== 'undefined' ? window.location.origin : ''}`;

  const copy = async () => {
    await navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-10">
      <Seo
        title="درباره این پروژه"
        description="روش کار، سیاست دقت و سطح‌بندی اطمینان در روایت تعاملی تاریخ نوکیا، ساخته‌ی تک‌نما."
        path="/about"
        type="website"
      />

      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">درباره این پروژه</h1>

      {/* ناشر */}
      <div className="mt-8 rounded-card border border-tn-line bg-tn-panel p-6">
        <TechNamaLogo size={40} />
        <p className="mt-4 max-w-2xl text-tn-muted">
          این سایت همراهِ تعاملی مستند «نوکیا: از کاغذ تا شبکه» از کانال تک‌نماست.
          هدفش این است که چیزهایی که در ویدیو جا نمی‌شوند — جزئیات، اعداد، منابع و مشخصات —
          جایی در دسترس باشند که بشود با خیال راحت بررسی‌شان کرد.
        </p>
        <p className="mt-3 text-sm text-tn-muted">
          داستان‌هایی از دنیای تکنولوژی و علم؛ کوتاه، دقیق، دیدنی.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href="https://www.youtube.com/@TechNamaFA" variant="watch">
            کانال تک‌نما در یوتیوب
          </Button>
          <Button to="/watch" variant="secondary">صفحه مستند</Button>
        </div>
      </div>

      {/* آمار سایت */}
      <h2 className="mt-14 mb-4 text-2xl font-bold">این سایت از چه ساخته شده</h2>
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { n: timeline.length, l: 'رویداد تاریخی' },
          { n: products.length, l: 'مدل در موزه' },
          { n: people.length, l: 'پروفایل افراد' },
          { n: sources.length, l: 'منبع ثبت‌شده' },
        ].map((x, i) => (
          <div key={i} className="rounded-card border border-tn-line bg-tn-ink/40 p-5 text-center">
            <div className="latin text-3xl font-black text-tn-cyan">{toFa(x.n)}</div>
            <div className="mt-1 text-xs text-tn-muted-strong">{x.l}</div>
          </div>
        ))}
      </div>

      {/* روش کار */}
      <h2 className="mt-14 mb-4 text-2xl font-bold">روش کار</h2>
      <ol className="space-y-4 text-tn-muted">
        {[
          ['هر ادعا منبع دارد', 'هیچ عدد، تاریخ یا نقل‌قولی بدون ارجاع به منبع وارد سایت نمی‌شود. اگر نشان منبع کنار جمله‌ای نبود، آن جمله تفسیر ماست، نه واقعیت ثبت‌شده.'],
          ['سطح اطمینان نمایش داده می‌شود', 'به‌جای اینکه وانمود کنیم همه‌چیز را با قطعیت یکسان می‌دانیم، کنار هر داده سطح اطمینانش را می‌بینید.'],
          ['جای خالی خالی می‌ماند', 'وقتی چیزی را نمی‌دانیم، می‌نویسیم که نمی‌دانیم. بخش «آنچه هنوز تأیید نکرده‌ایم» در صفحه‌های افراد دقیقاً برای همین است.'],
          ['نقل‌قول فقط از منبع اولیه', 'هیچ نقل‌قولی از روی حافظه یا بازنویسی اینترنتی وارد نمی‌شود. اگر متن اصلی در دسترس نباشد، نقل‌قول اصلاً نمی‌آید.'],
          ['تصویر فقط با مجوز روشن', 'تصاویر یا از منابع با مجوز Creative Commons می‌آیند یا تصویرسازی اختصاصی تک‌نما هستند. نام پدیدآورنده و نوع مجوز زیر هر تصویر نوشته می‌شود.'],
          ['روایت تک‌علتی نمی‌سازیم', 'افول نوکیا یک دلیل نداشت. هر جا که روایت ساده‌شده رایج باشد، در بخش «چرا مهم است؟» تصحیحش می‌کنیم.'],
        ].map(([t, d], i) => (
          <li key={i} className="rounded-card border-r-4 border-tn-cyan bg-tn-panel/50 p-5">
            <h3 className="font-bold text-tn-text">{toFa(i + 1)}. {t}</h3>
            <p className="mt-1 text-sm">{d}</p>
          </li>
        ))}
      </ol>

      {/* سطح‌بندی اطمینان */}
      <h2 className="mt-14 mb-4 text-2xl font-bold">نشان‌های اطمینان یعنی چه</h2>
      <div className="overflow-hidden rounded-card border border-tn-line">
        {CONF_RULES.map((c, i) => (
          <div key={i} className="flex gap-4 border-b border-tn-line bg-tn-panel p-4 last:border-b-0">
            <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: c.color }} />
            <div>
              <div className="font-bold">{c.label}</div>
              <p className="mt-1 text-sm text-tn-muted">{c.rule}</p>
            </div>
          </div>
        ))}
      </div>

      {/* سیاست خطا */}
      <h2 className="mt-14 mb-4 text-2xl font-bold">سیاست خطا</h2>
      <div className="rounded-card border border-tn-line bg-tn-panel p-6 text-tn-muted">
        <p>
          این سایت قطعاً خطا دارد. وقتی خطایی گزارش شود و درست باشد، سه کار انجام می‌دهیم:
          داده را اصلاح می‌کنیم، منبع جدید را در صفحه‌ی منابع ثبت می‌کنیم، و اگر خطا در خود
          مستند هم بوده، در توضیحات ویدیو تصحیح می‌آید.
        </p>
        <p className="mt-3">
          تصحیح‌ها پنهان نمی‌شوند. اگر عددی تغییر کند، سطح اطمینان و منبعش هم همان‌جا به‌روز می‌شود.
        </p>
      </div>

      {/* فرم گزارش خطا */}
      <h2 className="mt-14 mb-2 text-2xl font-bold">گزارش خطا</h2>
      <p className="mb-5 text-sm text-tn-muted">
        این سایت سروری برای دریافت فرم ندارد. فرم را پر کنید، متنش را کپی کنید و
        زیر ویدیوی مستند یا در کامنت کانال برای ما بفرستید.
      </p>

      <div className="space-y-4 rounded-card border border-tn-line bg-tn-panel p-6">
        <div>
          <label htmlFor="rep-page" className="mb-1 block text-sm">کدام صفحه یا بخش؟</label>
          <input id="rep-page" value={form.page}
            onChange={(e) => setForm({ ...form, page: e.target.value })}
            placeholder="مثلاً: صفحه Nokia 3310، بخش مشخصات"
            className="w-full rounded-xl border border-tn-line bg-tn-ink/50 px-4 py-2.5
                       text-tn-text outline-none placeholder:text-tn-muted focus:border-tn-cyan" />
        </div>
        <div>
          <label htmlFor="rep-problem" className="mb-1 block text-sm">مشکل چیست؟</label>
          <textarea id="rep-problem" rows={4} value={form.problem}
            onChange={(e) => setForm({ ...form, problem: e.target.value })}
            placeholder="چه چیزی نادرست است و درستش چه باید باشد؟"
            className="w-full rounded-xl border border-tn-line bg-tn-ink/50 px-4 py-2.5
                       text-tn-text outline-none placeholder:text-tn-muted focus:border-tn-cyan" />
        </div>
        <div>
          <label htmlFor="rep-source" className="mb-1 block text-sm">منبع پیشنهادی (اختیاری)</label>
          <input id="rep-source" value={form.source}
            onChange={(e) => setForm({ ...form, source: e.target.value })}
            placeholder="لینک یا نام کتاب و گزارش"
            className="w-full rounded-xl border border-tn-line bg-tn-ink/50 px-4 py-2.5
                       text-tn-text outline-none placeholder:text-tn-muted focus:border-tn-cyan" />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={copy}>{copied ? 'کپی شد' : 'کپی متن گزارش'}</Button>
          <Button href="https://www.youtube.com/@TechNamaFA" variant="secondary">
            رفتن به کانال برای ارسال
          </Button>
        </div>
        <p className="text-xs text-tn-muted" aria-live="polite">
          {copied ? 'متن گزارش در حافظه کپی شد. حالا در کامنت کانال بچسبانید.' : ' '}
        </p>

        <details className="text-xs text-tn-muted">
          <summary className="cursor-pointer hover:text-tn-cyan">پیش‌نمایش متنی که کپی می‌شود</summary>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-tn-ink/60 p-3">{report}</pre>
        </details>
      </div>

      {/* سلب مسئولیت */}
      <aside className="mt-14 rounded-card border border-tn-line bg-tn-ink/40 p-6 text-sm text-tn-muted">
        <h2 className="mb-2 font-bold text-tn-text">سلب مسئولیت</h2>
        <p>
          این سایت یک روایت مستقل از تک‌نماست و هیچ وابستگی رسمی به{' '}
          <span className="latin">Nokia Corporation</span> یا{' '}
          <span className="latin">HMD Global</span> ندارد. نام‌ها و علائم تجاری متعلق به صاحبانشان هستند.
          تصاویر دارای مجوز با ذکر پدیدآورنده و نوع مجوز نمایش داده می‌شوند.
        </p>
      </aside>
    </section>
  );
}
