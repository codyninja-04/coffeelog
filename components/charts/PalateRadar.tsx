'use client';

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import { PALATE_DIMENSIONS } from '@/lib/constants';
import type { PalateScores } from '@/lib/types';

// Radar of the six palate dimensions on a dark ground. Accepts an averaged
// score set so it works for a single tasting or a coffee's running average.
export function PalateRadar({
  scores,
  height = 260,
}: {
  scores: PalateScores;
  height?: number;
}) {
  const data = PALATE_DIMENSIONS.map((d) => ({
    dimension: d.label,
    value: scores[d.key] ?? 0,
  }));

  const hasAny = data.some((d) => d.value > 0);
  if (!hasAny) {
    return (
      <div
        className="flex items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted"
        style={{ height }}
      >
        No scores recorded yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="#4A3A28" />
        <PolarAngleAxis
          dataKey="dimension"
          tick={{ fill: '#A89070', fontSize: 12 }}
        />
        <Radar
          dataKey="value"
          stroke="#E8A838"
          fill="#E8A838"
          fillOpacity={0.35}
          dot={{ r: 3, fill: '#E8A838' }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
