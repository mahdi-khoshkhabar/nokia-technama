import { useMotion } from '@/providers/MotionProvider';

export function MotionToggle() {
  const { reduced, toggle } = useMotion();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={reduced}
      className="rounded-pill border border-tn-line px-3 py-1.5 text-xs text-tn-muted hover:text-tn-text"
      title={reduced ? 'روشن کردن انیمیشن‌ها' : 'حالت کم‌حرکت'}
    >
      {reduced ? 'کم‌حرکت: روشن' : 'کم‌حرکت: خاموش'}
    </button>
  );
}
