import { Link } from 'react-router-dom';
import type { Product } from '@/data/types';
import { PhoneSilhouette } from './PhoneSilhouette';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { useTilt } from '@/hooks/useTilt';
import { eraById } from '@/data/eras';
import { toFa } from '@/utils/digits';
import { assetUrl } from '@/lib/asset';

export function ProductCard({ product }: { product: Product }) {
  const tilt = useTilt<HTMLDivElement>(10);
  const accent = eraById(product.era).palette.accent;

  return (
    <Link to={`/products/${product.id}`} className="block h-full">
      <div
        ref={tilt}
        className="group flex h-full flex-col items-center rounded-card border border-tn-line
                   bg-tn-panel p-5 text-center transition
                   hover:border-tn-cyan/40 hover:shadow-[var(--shadow-glow)]"
      >
        {product.image ? (
          <figure className="w-full">
            <img
              src={assetUrl(product.image.src)}
              alt={product.image.alt}
              loading="lazy"
              decoding="async"
              className="h-44 w-full rounded-card object-cover"
            />
            <figcaption className="mt-1 text-[10px] text-tn-muted">
              {product.image.author}
              {' — '}
              <span className="latin">{product.image.license}</span>
            </figcaption>
          </figure>
        ) : (
          <PhoneSilhouette
            type={product.silhouette}
            color={accent}
            className="h-32 opacity-85 transition group-hover:opacity-100"
          />
        )}

        <div className="latin mt-4 text-sm" style={{ color: accent }}>
          {toFa(product.year)}
        </div>

        <h3 className="latin mt-1 font-bold">{product.model}</h3>

        <p className="mt-1 line-clamp-2 text-xs text-tn-muted-strong">
          {product.tagline}
        </p>

        <div className="mt-3">
          <ConfidenceBadge level={product.confidence} />
        </div>
      </div>
    </Link>
  );
}
