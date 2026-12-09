import { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import { PhoneSilhouette } from './PhoneSilhouette';
import type { Product } from '@/data/types';

const LABEL: Record<Product['motion'], string> = {
  'slide-two-way': 'کشوی دوطرفه را ببین',
  'flip-open': 'باز شدن صدفی را ببین',
  'slide-cover': 'درپوش کشویی را ببین',
  'snake': 'Snake را اجرا کن',
  'aperture': 'دیافراگم دوربین را ببین',
  'pulse': 'سیگنال را ببین',
};

export function ProductMotionScene({ product }: { product: Product }) {
  const scope = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const { reduced } = useMotion();
  const [played, setPlayed] = useState(false);

  useGSAP(() => {
    const root = scope.current!;
    const upper = root.querySelector('[data-upper]');
    const cover = root.querySelector('[data-cover]');
    const dots  = root.querySelectorAll('[data-snake-dot]');
    const iris  = root.querySelectorAll('[data-iris]');
    const rings = root.querySelectorAll('[data-ring]');

    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });

    switch (product.motion) {
      case 'slide-two-way':
        tl.to(upper, { y: -34, duration: 0.5 })
          .to(upper, { y: 0, duration: 0.45 }, '+=0.5')
          .to(root, { rotation: 90, duration: 0.5 }, '+=0.2')
          .to(upper, { x: 34, duration: 0.45 })
          .to(upper, { x: 0, duration: 0.4 }, '+=0.4')
          .to(root, { rotation: 0, duration: 0.45 });
        break;

      case 'flip-open':
        tl.to(upper, { rotationX: -160, transformOrigin: 'bottom center', duration: 0.8 })
          .from('[data-inner]', { opacity: 0, duration: 0.3 }, '-=0.2')
          .to(upper, { rotationX: 0, duration: 0.7 }, '+=1.2');
        break;

      case 'slide-cover':
        tl.to(cover, { y: 46, duration: 0.45 })
          .to(cover, { y: 0, duration: 0.4 }, '+=0.9');
        break;

      case 'snake':
        tl.to(dots, {
          opacity: 1, duration: 0.08,
          stagger: { each: 0.09, repeat: 1, yoyo: true },
        });
        break;

      case 'aperture':
        tl.to(iris, { rotation: 45, scale: 0.45, transformOrigin: 'center', duration: 0.5 })
          .to(iris, { rotation: 0, scale: 1, duration: 0.5 }, '+=0.6');
        break;

      default:
        tl.to(rings, {
          scale: 2.2, opacity: 0, transformOrigin: 'center',
          duration: 1.1, stagger: 0.18, ease: 'sine.out',
        });
    }

    tlRef.current = tl;
    if (reduced) tl.progress(1).pause();
  }, { scope, dependencies: [product.id, reduced] });

  const play = () => {
    if (reduced || !tlRef.current) return;
    setPlayed(true);
    tlRef.current.restart();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div ref={scope} onMouseEnter={play}
           className="relative flex h-72 w-full items-center justify-center">

        {/* بدنه‌ی پایه */}
        <PhoneSilhouette type={product.silhouette} className="h-64" />

        {/* لایه‌های مخصوص هر حرکت */}
        <svg viewBox="0 0 120 220" className="absolute h-64" aria-hidden>
          {product.motion === 'slide-two-way' && (
            <g data-upper>
              <rect x="28" y="14" width="64" height="96" rx="12"
                    fill="var(--era-base)" stroke="var(--era-accent)" strokeWidth="2.5" />
              <rect x="38" y="28" width="44" height="60" rx="3"
                    fill="var(--era-accent)" opacity="0.35" />
            </g>
          )}

          {product.motion === 'flip-open' && (
            <>
              <g data-inner opacity="0.6">
                <rect x="14" y="86" width="92" height="48" rx="4"
                      fill="var(--era-accent)" opacity="0.2" />
              </g>
              <g data-upper>
                <rect x="8" y="78" width="104" height="64" rx="8"
                      fill="var(--era-base)" stroke="var(--era-accent)" strokeWidth="2.5" />
              </g>
            </>
          )}

          {product.motion === 'slide-cover' && (
            <g data-cover>
              <path d="M32,118 C32,118 52,114 72,118 L72,178 C52,182 32,178 32,178 Z"
                    fill="var(--era-base)" stroke="var(--era-accent)" strokeWidth="2.5" />
            </g>
          )}

          {product.motion === 'snake' && (
            <g>
              {Array.from({ length: 14 }).map((_, i) => (
                <rect key={i} data-snake-dot
                      x={44 + (i % 7) * 5} y={40 + Math.floor(i / 7) * 5}
                      width="4" height="4" rx="1"
                      fill="var(--era-accent)" opacity="0" />
              ))}
            </g>
          )}

          {product.motion === 'aperture' && (
            <g>
              {Array.from({ length: 6 }).map((_, i) => (
                <path key={i} data-iris
                      d="M60,52 L72,74 L48,74 Z"
                      fill="var(--era-accent)" opacity="0.45"
                      transform={`rotate(${i * 60} 60 74)`} />
              ))}
              <circle cx="60" cy="74" r="26" fill="none"
                      stroke="var(--era-accent)" strokeWidth="2" />
            </g>
          )}

          {product.motion === 'pulse' && (
            <g>
              {[0, 1, 2].map((i) => (
                <circle key={i} data-ring cx="60" cy="110" r="22"
                        fill="none" stroke="var(--era-accent)" strokeWidth="1.5" opacity="0.6" />
              ))}
            </g>
          )}
        </svg>
      </div>

      {!reduced && (
        <button type="button" onClick={play}
          className="rounded-pill border border-tn-cyan/70 px-5 py-2 text-sm text-tn-cyan hover:bg-tn-cyan/10">
          {played ? 'دوباره' : LABEL[product.motion]}
        </button>
      )}
    </div>
  );
}
