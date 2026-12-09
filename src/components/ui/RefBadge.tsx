import { getSources } from '@/data/getters';
import { toFa } from '@/utils/digits';

export function RefBadge({ ids }: { ids: string[] }) {
  const srcs = getSources(ids);
  if (!srcs.length) return null;
  const title = srcs.map((s) => s!.title + ' — ' + s!.publisher).join(' | ');
  return (
    <sup className="text-tn-cyan" title={title}>
      {srcs.map((s, i) => (
        <a key={s!.id} href={`/sources#${s!.id}`} className="px-0.5 hover:underline">
          [{toFa(i + 1)}]
        </a>
      ))}
    </sup>
  );
}
