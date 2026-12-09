import { useSearchParams } from 'react-router-dom';

/** پارامتر ?t=14:32 یا ?t=872 (ثانیه) را می‌خواند */
export function useDeepLinkTime(): string | null {
  const [params] = useSearchParams();
  const t = params.get('t');
  if (!t) return null;
  if (t.includes(':')) return t;
  const sec = Number(t);
  if (Number.isNaN(sec)) return null;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
