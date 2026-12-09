import { useScrollProgress } from '@/hooks/useScrollProgress';

export function ProgressBar() {
  const p = useScrollProgress();
  const pct = Math.round(p * 100);
  return (
    <div
      className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent"
      role="progressbar"
      aria-label="پیشرفت مطالعه"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full bg-tn-cyan transition-[width] duration-150"
           style={{ width: `${pct}%` }} />
    </div>
  );
}
