import type { Confidence } from '@/data/types';

const MAP: Record<Confidence, { label: string; color: string }> = {
  high: { label: 'تأییدشده', color: 'var(--color-conf-high)' },
  medium: { label: 'منبع معتبر', color: 'var(--color-conf-medium)' },
  low: { label: 'نیازمند بررسی', color: 'var(--color-conf-low)' },
  unverified: { label: 'تأییدنشده', color: 'var(--color-conf-unverified)' },
};

export function ConfidenceBadge({ level }: { level: Confidence }) {
  const { label, color } = MAP[level];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-tn-muted" title={label}>
      <span className="inline-block h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
