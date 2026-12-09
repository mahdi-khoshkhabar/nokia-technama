import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import type { TimelineEvent } from '@/data/types';
import { RefBadge } from '@/components/ui/RefBadge';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { toFa } from '@/utils/digits';

export function ChapterTimeline({ events }: { events: TimelineEvent[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  useGSAP(() => {
    const fill = scope.current!.querySelector('.tl-fill');
    const nodes = scope.current!.querySelectorAll('[data-ev]');

    if (reduced) {
      gsap.set(fill, { scaleY: 1 });
      gsap.set(nodes, { opacity: 1, x: 0 });
      return;
    }

    // خط عمودی با اسکرول پر می‌شود
    gsap.fromTo(fill, { scaleY: 0 }, {
      scaleY: 1, transformOrigin: 'top', ease: 'none',
      scrollTrigger: { trigger: scope.current, start: 'top 60%', end: 'bottom 70%', scrub: true },
    });

    // هر رویداد با ورود روشن می‌شود؛ رویدادهای حساس آرام‌تر و بدون حرکت افقی
    nodes.forEach((node) => {
      const isSensitive = node.getAttribute('data-sensitive') === 'true';
      gsap.fromTo(node,
        { opacity: 0, x: isSensitive ? 0 : 24 },
        {
          opacity: 1,
          x: 0,
          duration: isSensitive ? 1.2 : 0.6,
          ease: isSensitive ? 'sine.out' : 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 82%' },
        });
    });
  }, { scope, dependencies: [reduced, events.length] });

  return (
    <div ref={scope} className="relative mt-10 pr-6">
      {/* ریل خط زمانی (سمت راست در RTL) */}
      <div className="absolute right-1 top-0 h-full w-px bg-tn-line" />
      <div className="tl-fill absolute right-1 top-0 h-full w-px origin-top"
           style={{ background: 'var(--era-accent)' }} />

      <ul className="space-y-8">
        {events.map((ev) => (
          <li key={ev.id} data-ev data-sensitive={ev.sensitive ? 'true' : 'false'} className="relative">
            <span
              className="absolute right-[-1.35rem] top-2 h-3 w-3 rounded-full border-2"
              style={{
                borderColor: 'var(--era-accent)',
                background: 'var(--era-base)',
                opacity: ev.sensitive ? 0.6 : 1,
              }}
            />
            <div className="latin text-sm text-tn-muted">{toFa(formatDate(ev.date))}</div>
            <h3 className="mt-1 text-lg font-bold">
              {ev.title} <RefBadge ids={ev.sourceIds} />
            </h3>
            <p className="mt-1 text-tn-muted">{ev.summary}</p>
            {ev.whyItMatters && (
              <p className="mt-2 border-r-2 pr-3 text-sm text-tn-text/90"
                 style={{ borderColor: 'var(--era-accent)' }}>
                چرا مهم است؟ {ev.whyItMatters}
              </p>
            )}
            <div className="mt-2"><ConfidenceBadge level={ev.confidence} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatDate(d: string): string {
  // '1991-07-01' → '۱ ژوئیه ۱۹۹۱' ساده‌سازی‌شده؛ فعلاً فقط سال و ماه
  const [y, m] = d.split('-');
  const months = ['', 'ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن',
    'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];
  return m ? `${months[+m]} ${y}` : y;
}
