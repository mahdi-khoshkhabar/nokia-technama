import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { getProducts } from '@/data/getters';
import { toFa } from '@/utils/digits';
import { Link } from 'react-router-dom';

export function PhoneWallScene() {
  const scope = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const { reduced } = useMotion();

  const phones = getProducts()
    .filter((p) => p.era === 'golden-age' || p.era === 'breaking-point')
    .slice(0, 20);

  useGSAP(() => {
    const cards = scope.current!.querySelectorAll<HTMLElement>('[data-phone-card]');
    const counter = counterRef.current!;

    if (reduced) {
      gsap.set(cards, { opacity: 1, y: 0 });
      counter.textContent = toFa('38.6') + '٪';
      return;
    }

    // کارت‌ها با stagger از پایین می‌آیند
    gsap.from(cards, {
      opacity: 0,
      y: 60,
      scale: 0.85,
      duration: 0.7,
      stagger: { amount: 1.2, grid: [4, 5], from: 'center' },
      ease: 'power3.out',
      scrollTrigger: {
        trigger: scope.current,
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: false,
        toggleActions: 'play none none reverse',
      },
    });

    // شمارنده سهم بازار با اسکرول scrub
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 38.6,
      scrollTrigger: {
        trigger: scope.current,
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 1,
        onUpdate: () => {
          counter.textContent = toFa(obj.val.toFixed(1)) + '٪';
        },
      },
    });
  }, { scope, dependencies: [reduced, phones.length] });

  return (
    <div ref={scope} className="my-16 py-8">
      {/* شمارنده */}
      <div className="mb-8 text-center">
        <div className="text-sm text-tn-muted">سهم نوکیا از بازار جهانی تلفن همراه</div>
        <div className="mt-1 text-7xl font-black" style={{ color: '#9BD84E' }}>
          <span ref={counterRef}>۰٪</span>
        </div>
        <div className="latin text-sm text-tn-muted mt-1">۲۰۰۸ — اوج تاریخی</div>
      </div>

      {/* گرید گوشی‌ها */}
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
        {phones.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`}>
            <div
              data-phone-card
              className="group flex flex-col items-center rounded-xl border border-tn-line
                         bg-tn-panel p-3 text-center transition
                         hover:border-tn-cyan/40 hover:scale-105 cursor-pointer"
            >
              {/* سیلوئت گوشی SVG */}
              <svg viewBox="0 0 60 100" aria-hidden
                   className="w-10 opacity-80 group-hover:opacity-100 transition">
                <rect x="8" y="2" width="44" height="96" rx="8"
                      fill="none" stroke="#9BD84E" strokeWidth="2.5" />
                <rect x="18" y="8" width="24" height="4" rx="2" fill="#9BD84E" opacity="0.5" />
                <circle cx="30" cy="88" r="4" fill="#9BD84E" opacity="0.5" />
              </svg>
              <div className="latin mt-2 text-[10px] font-bold text-tn-text leading-tight">
                {p.model}
              </div>
              <div className="text-[9px] text-tn-muted">{toFa(p.year)}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
