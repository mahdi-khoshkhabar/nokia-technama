import { ScrollTrigger } from '@/lib/gsap';

const pinned = new Set<ScrollTrigger>();

export function registerPinnedScene(st: ScrollTrigger) {
  pinned.add(st);
  // اگر بیش از دو صحنه pin همزمان زنده باشند، دورترین‌ها غیرفعال می‌شوند
  if (pinned.size > 2) {
    const sorted = [...pinned].sort(
      (a, b) => Math.abs(a.start - window.scrollY) - Math.abs(b.start - window.scrollY),
    );
    sorted.slice(2).forEach((t) => t.disable(false));
    sorted.slice(0, 2).forEach((t) => t.enable(false));
  }
}

export function unregisterPinnedScene(st: ScrollTrigger) {
  pinned.delete(st);
}
