import { Link } from 'react-router-dom';
import { TechNamaLogo } from '@/components/brand/TechNamaLogo';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-tn-line bg-tn-ink/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <TechNamaLogo />
          <p className="mt-3 text-sm text-tn-muted">
            داستان‌هایی از دنیای تکنولوژی و علم؛ کوتاه، دقیق، دیدنی.
          </p>
          <a
            href="https://www.youtube.com/@TechNamaFA"
            target="_blank" rel="noreferrer"
            className="mt-2 inline-block text-sm text-tn-cyan hover:underline latin"
          >
            @TechNamaFA
          </a>
        </div>

        <nav className="text-sm text-tn-muted">
          <h4 className="mb-3 font-bold text-tn-text">این روایت</h4>
          <Link to="/chapters" className="block py-1 hover:text-tn-text">فصل‌ها</Link>
          <Link to="/products" className="block py-1 hover:text-tn-text">موزه محصولات</Link>
          <Link to="/people" className="block py-1 hover:text-tn-text">آدم‌ها</Link>
          <Link to="/sources" className="block py-1 hover:text-tn-text">منابع</Link>
          <Link to="/about" className="block py-1 hover:text-tn-text">درباره پروژه</Link>
        </nav>

        <div className="text-xs leading-relaxed text-tn-muted">
          <h4 className="mb-3 font-bold text-tn-text">سلب مسئولیت</h4>
          <p>
            این سایت یک روایت مستقل از تک‌نماست و هیچ وابستگی رسمی به
            {' '}<span className="latin">Nokia Corporation</span> یا
            {' '}<span className="latin">HMD Global</span> ندارد.
            نام‌ها و علائم تجاری متعلق به صاحبانشان هستند.
          </p>
        </div>
      </div>
      <div className="border-t border-tn-line px-5 py-4 text-center text-xs text-tn-muted">
        یک روایت تعاملی از تک‌نما
      </div>
    </footer>
  );
}
