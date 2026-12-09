import type { MetricSeries } from '@/data/types';
import { metricById } from '@/data/metrics';
import { ChartFrame } from './ChartFrame';
import { SlopeChart } from './SlopeChart';
import { HorizontalBarChart } from './HorizontalBarChart';
import { StatCards } from './StatCards';

export function MetricChartBody({ series }: { series: MetricSeries }) {
  if (series.renderer === 'slope') return <SlopeChart series={series} />;
  if (series.renderer === 'h-bars') return <HorizontalBarChart series={series} />;
  if (series.renderer === 'stat-cards') return <StatCards series={series} />;
  return null;
}

export function MetricChart({ id, series }: { id?: string; series?: MetricSeries }) {
  const metric = series ?? (id ? metricById(id) : undefined);
  if (!metric) return null;

  return (
    <ChartFrame series={metric}>
      <MetricChartBody series={metric} />
    </ChartFrame>
  );
}
