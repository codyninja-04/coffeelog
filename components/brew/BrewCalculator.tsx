'use client';

import { useState } from 'react';
import { BREW_METHODS } from '@/lib/constants';
import { BREW_GUIDES, calculateBrew } from '@/lib/brew/ratios';
import { humanize } from '@/lib/format';
import type { BrewMethod } from '@/lib/types';

// A small ratio calculator. Pick a method and a target cup size and it works
// back to the dose, alongside the third wave defaults for temperature and
// grind. A jumping off point, not a rulebook.
const METHODS = BREW_METHODS.filter((m) => BREW_GUIDES[m.value]);

export function BrewCalculator() {
  const [method, setMethod] = useState<BrewMethod>('v60');
  const [water, setWater] = useState('250');

  const result = calculateBrew(method, Number(water) || 0);

  return (
    <div className="space-y-6">
      <div>
        <label className="field-label">Brew method</label>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value as BrewMethod)}
          className="select-input"
        >
          {METHODS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.icon} {m.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="field-label">Target water (g)</label>
        <input
          type="number"
          value={water}
          onChange={(e) => setWater(e.target.value)}
          className="text-input"
        />
      </div>

      {result ? (
        <div className="card p-6 text-center">
          <p className="stat-label">Use</p>
          <p className="font-display text-5xl font-bold text-accent">{result.coffeeG}g</p>
          <p className="mt-1 text-sm text-muted">
            of coffee to {result.waterG}g water · ratio {result.ratioLabel}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 text-left">
            <Stat label="Water temp">
              {result.guide.waterTempC[0]}–{result.guide.waterTempC[1]} °C
            </Stat>
            <Stat label="Grind">{humanize(result.guide.grind)}</Stat>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted">{result.guide.note}</p>
        </div>
      ) : null}
    </div>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-3">
      <p className="stat-label">{label}</p>
      <p className="mt-0.5 font-semibold text-cream">{children}</p>
    </div>
  );
}
