import { gsap } from '@/lib/gsap';

/** will-change را فقط در طول اجرای tween روشن نگه می‌دارد */
export function withWillChange(targets: gsap.TweenTarget, props = 'transform, opacity') {
  return {
    onStart: () => gsap.set(targets, { willChange: props }),
    onComplete: () => gsap.set(targets, { willChange: 'auto' }),
    onReverseComplete: () => gsap.set(targets, { willChange: 'auto' }),
  };
}
