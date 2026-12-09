import { useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/providers/MotionProvider';
import type { Person } from '@/data/types';
import { getProductById, getTimeline } from '@/data/getters';

const W = 680;
const H = 420;
const CX = W / 2;
const CY = H / 2;
const R = 150;

export function ConnectionGraph({ person }: { person: Person }) {
  const scope = useRef<SVGSVGElement>(null);
  const { reduced } = useMotion();
  const nav = useNavigate();
  const events = getTimeline();

  const nodes = person.links.map((link, _i, arr) => {
    const isEvent = link.kind === 'event';
    const sameKind = arr.filter((l) => l.kind === link.kind);
    const idx = sameKind.indexOf(link);
    const n = sameKind.length;

    // رویدادها بالا (۱۸۰° تا ۳۶۰°)، محصولات پایین (۰° تا ۱۸۰°)
    const t = n === 1 ? 0.5 : idx / (n - 1);
    const angle = isEvent
      ? Math.PI + t * Math.PI
      : t * Math.PI;

    const label = isEvent
      ? events.find((e) => e.id === link.targetId)?.title ?? link.targetId
      : getProductById(link.targetId)?.model ?? link.targetId;

    const href = isEvent
      ? `/chapter/${events.find((e) => e.id === link.targetId)?.era ?? ''}`
      : `/products/${link.targetId}`;

    return {
      link,
      label,
      href,
      isEvent,
      x: CX + Math.cos(angle) * R,
      y: CY + Math.sin(angle) * R * 0.78,
    };
  });

  useGSAP(() => {
    const lines = scope.current!.querySelectorAll('[data-edge]');
    const dots = scope.current!.querySelectorAll('[data-node]');
    const core = scope.current!.querySelector('[data-core]');

    if (reduced) {
      gsap.set(lines, { drawSVG: '0% 100%', opacity: 0.5 });
      gsap.set(dots, { opacity: 1, scale: 1 });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: { trigger: scope.current, start: 'top 80%', toggleActions: 'play none none reverse' },
    });

    tl.from(core, { scale: 0, opacity: 0, transformOrigin: 'center', duration: 0.5, ease: 'back.out(2)' })
      .from(lines, { drawSVG: '0% 0%', duration: 0.6, stagger: 0.05, ease: 'power2.out' }, '-=0.2')
      .from(dots, { opacity: 0, scale: 0, transformOrigin: 'center', duration: 0.4, stagger: 0.05, ease: 'back.out(2)' }, '-=0.3');
  }, { scope, dependencies: [reduced, person.id] });

  if (nodes.length === 0) {
    return (
      <p className="rounded-card border border-dashed border-tn-line p-8 text-center text-sm text-tn-muted">
        هنوز هیچ اتصال تأییدشده‌ای بین این فرد و محصولات یا رویدادها ثبت نشده است.
      </p>
    );
  }

  return (
    <>
    <svg ref={scope} viewBox={`0 0 ${W} ${H}`} className="w-full">
      {/* یال‌ها */}
      {nodes.map((n, i) => (
        <line key={i} data-edge
          x1={CX} y1={CY} x2={n.x} y2={n.y}
          stroke="var(--era-accent)" strokeWidth="1.5" opacity="0.45" />
      ))}

      {/* مرکز: خود فرد */}
      <g data-core>
        <circle cx={CX} cy={CY} r="46" fill="var(--color-tn-panel)"
                stroke="var(--era-accent)" strokeWidth="2.5" />
        <text x={CX} y={CY + 5} textAnchor="middle" fontSize="13"
              fill="var(--color-tn-text)" fontWeight="700">
          {person.nameFa.split(' ')[0]}
        </text>
      </g>

      {/* گره‌ها */}
      {nodes.map((n, i) => (
        <g
          key={i}
          data-node
          role="link"
          tabIndex={0}
          aria-label={`${n.isEvent ? 'رویداد' : 'محصول'}: ${n.label}. ${n.link.relation}`}
          className="cursor-pointer focus:outline-none"
          onClick={() => nav(n.href)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nav(n.href); }
          }}
        >
          {/* حلقه فوکوس قابل دیدن — SVG خودش outline نمی‌گیرد */}
          <circle className="focus-ring" cx={n.x} cy={n.y} r="13"
                  fill="none" stroke="var(--color-tn-cyan)" strokeWidth="2.5" opacity="0" />
          <circle cx={n.x} cy={n.y} r="7"
                  fill={n.isEvent ? 'var(--era-accent)' : 'var(--color-tn-cyan)'} />
          <text
            x={n.x}
            y={n.y + (n.isEvent ? -16 : 24)}
            textAnchor="middle"
            fontSize="11"
            fill="var(--color-tn-muted)"
          >
            {n.label.length > 22 ? n.label.slice(0, 21) + '…' : n.label}
          </text>
          <title>{n.link.relation}</title>
        </g>
      ))}

      {/* راهنما */}
      <g fontSize="10" fill="var(--color-tn-muted)">
        <circle cx="20" cy={H - 28} r="5" fill="var(--era-accent)" />
        <text x="32" y={H - 24}>رویداد</text>
        <circle cx="20" cy={H - 12} r="5" fill="var(--color-tn-cyan)" />
        <text x="32" y={H - 8}>محصول</text>
      </g>
    </svg>

    {/* معادل متنی گراف */}
    <ul className="mt-4 flex flex-wrap gap-2">
      {nodes.map((n, i) => (
        <li key={i}>
          <Link to={n.href}
            className="rounded-pill border border-tn-line px-3 py-1 text-xs text-tn-muted
                       hover:border-tn-cyan/40 hover:text-tn-text
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-tn-cyan">
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
    </>
  );
}
