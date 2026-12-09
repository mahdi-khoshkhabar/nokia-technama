import { Button } from '@/components/ui/Button';
import { Seo } from '@/components/seo/Seo';

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <Seo
        title="صفحه پیدا نشد"
        description="این نشانی در روایت نوکیا وجود ندارد."
        path="/404"
        type="website"
      />
      <div className="latin text-7xl font-black text-tn-muted">404</div>
      <h1 className="mt-4 text-3xl font-extrabold">این صفحه در تاریخ نوکیا نیست</h1>
      <p className="mx-auto mt-3 max-w-md text-tn-muted">
        نشانی‌ای که دنبالش بودید پیدا نشد؛ شاید جابه‌جا شده یا اصلاً ساخته نشده باشد.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/">بازگشت به آغاز روایت</Button>
        <Button to="/products" variant="watch">موزه محصولات</Button>
      </div>
    </section>
  );
}
