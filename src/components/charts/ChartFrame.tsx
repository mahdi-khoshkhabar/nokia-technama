import { useState, type ReactNode } from 'react';
import type { Confidence, MetricPoint, MetricSeries } from '@/data/types';
import { UNIT_BADGE, UNIT_LABEL, UNIT_COLOR, formatValue } from '@/utils/units';
import { getSources } from '@/data/getters';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';

type ChartFrameFromSeries = {
  series: MetricSeries;
  children: ReactNode;
};

type ChartFrameExplicit = {
  title: string;
  takeaway?: string;
  units: MetricPoint['unit'][];
  confidence: Confidence;
  caveat?: string;
  sourceIds: string[];
  points?: MetricPoint[];
  children: ReactNode;
};

type ChartFrameProps = ChartFrameFromSeries | ChartFrameExplicit;

const CONF_ORDER: Record<Confidence, number> = {
  unverified: 0,
  low: 1,
  medium: 2,
  high: 3,
};

function isSeriesProps(props: ChartFrameProps): props is ChartFrameFromSeries {
  return 'series' in props;
}

function getLowestConfidence(points: MetricPoint[]): Confidence {
  return points.reduce(
    (acc, point) => (CONF_ORDER[point.confidence] < CONF_ORDER[acc] ? point.confidence : acc),
    'high' as Confidence,
  );
}

export function ChartFrame(props: ChartFrameProps) {
  const [open, setOpen] = useState(false);

  const title = isSeriesProps(props) ? props.series.title : props.title;
  const takeaway = isSeriesProps(props) ? props.series.takeaway : props.takeaway;
  const caveat = isSeriesProps(props) ? props.series.caveat : props.caveat;
  const points = isSeriesProps(props) ? props.series.points : props.points ?? [];
  const units = isSeriesProps(props)
    ? [...new Set(props.series.points.map((point) => point.unit))]
    : props.units;
  const sourceIds = isSeriesProps(props)
    ? [...new Set(props.series.points.flatMap((point) => point.sourceIds))]
    : props.sourceIds;
  const confidence = isSeriesProps(props)
    ? getLowestConfidence(props.series.points)
    : props.confidence;

  const sources = getSources(sourceIds);

  const readableSummary = points.length
    ? points
        .map((point) =>
          `${point.label ?? point.year}: ${formatValue(point.value, point.unit)} ${UNIT_LABEL[point.unit]}`,
        )
        .join('، ')
    : '';

  return (
    <figure className="rounded-card border border-tn-line bg-tn-panel/70 p-5">
      <header className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold">{title}</h3>
          {takeaway && <p className="mt-1 text-sm text-tn-muted-strong">{takeaway}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {units.map((unit) => (
            <span
              key={unit}
              className="latin rounded-pill border px-2.5 py-0.5 text-[11px]"
              style={{ borderColor: UNIT_COLOR[unit] + '80', color: UNIT_COLOR[unit] }}
              title={UNIT_LABEL[unit]}
            >
              {UNIT_BADGE[unit]}
            </span>
          ))}
          <ConfidenceBadge level={confidence} />
        </div>
      </header>

      <div className="py-2">
        <div aria-hidden="true">{props.children}</div>
        {readableSummary && (
          <p className="sr-only">
            نمودار {title}. {takeaway ?? ''} داده‌ها: {readableSummary}.
            {caveat ? ` یادداشت احتیاط: ${caveat}` : ''}
          </p>
        )}
      </div>

      {caveat && (
        <div className="mt-4 flex gap-2 rounded-lg border border-tn-line bg-tn-ink/40 p-3 text-xs leading-6 text-tn-muted-strong">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="mt-0.5 shrink-0"
            aria-hidden
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4m0 4h.01" strokeLinecap="round" />
          </svg>
          <span>{caveat}</span>
        </div>
      )}

      {sources.length > 0 && (
        <div className="mt-3 text-xs">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="text-tn-muted-strong hover:text-tn-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-tn-cyan"
          >
            {open ? 'بستن منابع' : `منابع این نمودار (${sources.length})`}
          </button>

          {open && (
            <ul className="mt-2 space-y-1 border-t border-tn-line pt-3">
              {sources.map((source) => (
                <li key={source!.id}>
                  <a
                    href={source!.url}
                    target="_blank"
                    rel="noreferrer"
                    className="latin text-tn-cyan hover:underline"
                  >
                    {source!.title}
                  </a>
                  <span className="latin mr-2 text-tn-muted-strong">— {source!.publisher}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </figure>
  );
}
