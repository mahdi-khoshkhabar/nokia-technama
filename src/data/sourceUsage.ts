import { sources } from './sources';
import { timeline } from './timeline';
import { people } from './people';
import { products } from './products';
import { metrics } from './metrics';
import { chapters } from './chapters';
import type { Confidence } from './types';

export interface SourceUsage {
  sourceId: string;
  /** جاهایی که به این منبع ارجاع داده‌اند */
  refs: { kind: 'event' | 'person' | 'product' | 'metric' | 'chapter'; id: string; title: string; href: string }[];
  /** بالاترین سطح اطمینانی که این منبع پشتیبانی می‌کند */
  topConfidence: Confidence;
  count: number;
}

const ORDER: Record<Confidence, number> = { unverified: 0, low: 1, medium: 2, high: 3 };

export function buildSourceUsage(): SourceUsage[] {
  const map = new Map<string, SourceUsage>();

  const ensure = (id: string): SourceUsage => {
    if (!map.has(id)) {
      map.set(id, { sourceId: id, refs: [], topConfidence: 'unverified', count: 0 });
    }
    return map.get(id)!;
  };

  const add = (
    ids: string[] | undefined,
    kind: SourceUsage['refs'][number]['kind'],
    id: string,
    title: string,
    href: string,
    conf: Confidence,
  ) => {
    for (const sid of ids ?? []) {
      const u = ensure(sid);
      if (!u.refs.some((r) => r.kind === kind && r.id === id)) {
        u.refs.push({ kind, id, title, href });
      }
      if (ORDER[conf] > ORDER[u.topConfidence]) u.topConfidence = conf;
      u.count += 1;
    }
  };

  timeline.forEach((e) => add(e.sourceIds, 'event', e.id, e.title, `/chapter/${e.era}`, e.confidence));
  people.forEach((p) => {
    add(p.sourceIds, 'person', p.id, p.nameFa, `/people/${p.id}`, p.confidence);
    p.decisions.forEach((d) => add(d.sourceIds, 'person', p.id, `${p.nameFa}: ${d.title}`, `/people/${p.id}`, d.confidence));
    p.quotes?.forEach((q) => add(q.sourceIds, 'person', p.id, `${p.nameFa} (نقل‌قول)`, `/people/${p.id}`, q.confidence));
    p.links.forEach((l) => add(l.sourceIds, 'person', p.id, `${p.nameFa} (اتصال)`, `/people/${p.id}`, l.confidence));
  });
  products.forEach((pr) => {
    add(pr.sourceIds, 'product', pr.id, pr.model, `/products/${pr.id}`, pr.confidence);
    if (pr.unitsSold) add(pr.unitsSold.sourceIds, 'product', pr.id, `${pr.model} (فروش)`, `/products/${pr.id}`, pr.confidence);
  });
  metrics.forEach((m) =>
    m.points.forEach((pt) => add(pt.sourceIds, 'metric', m.id, m.title, `/data`, pt.confidence)),
  );
  chapters.forEach((c) => {
    add(c.sourceIds, 'chapter', c.era, c.kicker, `/chapter/${c.era}`, 'medium');
    c.notInVideo.forEach((n) => add(n.sourceIds, 'chapter', c.era, n.title, `/chapter/${c.era}`, 'medium'));
  });

  return sources.map((s) => map.get(s.id) ?? {
    sourceId: s.id, refs: [], topConfidence: 'unverified', count: 0,
  });
}

export const sourceUsage = buildSourceUsage();
export const usageById = (id: string) => sourceUsage.find((u) => u.sourceId === id);
