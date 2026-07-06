'use client';

import { useState } from 'react';
import { PalateRadar } from '@/components/charts/PalateRadar';
import { PALATE_DIMENSIONS } from '@/lib/constants';
import type { PalateScores } from '@/lib/types';

export interface CompareItem {
  id: string;
  name: string;
  roaster: string | null;
  overall: number | null;
  scores: PalateScores;
}

// Side by side comparison of two coffees from the taster's own collection.
// The current coffee is fixed on the left, the right is chosen from a dropdown
// of everything else they have scored.
export function CompareView({
  base,
  others,
}: {
  base: CompareItem;
  others: CompareItem[];
}) {
  const [otherId, setOtherId] = useState<string>(others[0]?.id ?? '');
  const other = others.find((o) => o.id === otherId) ?? null;

  if (others.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted">
        Score at least one other coffee to unlock a side by side comparison.
      </p>
    );
  }

  return (
    <div className="py-6">
      <label className="field-label">Compare against</label>
      <select
        value={otherId}
        onChange={(e) => setOtherId(e.target.value)}
        className="select-input max-w-sm"
      >
        {others.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name}
            {o.roaster ? ` — ${o.roaster}` : ''}
          </option>
        ))}
      </select>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <ComparePanel item={base} />
        {other ? <ComparePanel item={other} /> : null}
      </div>

      {other ? (
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface text-left text-muted">
                <th className="px-4 py-2 font-medium">Dimension</th>
                <th className="px-4 py-2 text-center font-medium">{base.name}</th>
                <th className="px-4 py-2 text-center font-medium">{other.name}</th>
              </tr>
            </thead>
            <tbody>
              {PALATE_DIMENSIONS.map((d) => (
                <tr key={d.key} className="border-t border-border">
                  <td className="px-4 py-2 text-muted">{d.label}</td>
                  <td className="px-4 py-2 text-center font-semibold text-cream">
                    {base.scores[d.key] ?? '—'}
                  </td>
                  <td className="px-4 py-2 text-center font-semibold text-cream">
                    {other.scores[d.key] ?? '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}

function ComparePanel({ item }: { item: CompareItem }) {
  return (
    <div className="surface-card p-4">
      <p className="font-display text-lg font-bold text-cream">{item.name}</p>
      <p className="text-sm text-muted">{item.roaster ?? 'Unknown roaster'}</p>
      <p className="mt-1 text-sm text-accent">
        {item.overall != null ? `${item.overall} / 5 overall` : 'No overall score'}
      </p>
      <div className="mt-2">
        <PalateRadar scores={item.scores} height={230} />
      </div>
    </div>
  );
}
