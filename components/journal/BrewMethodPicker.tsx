'use client';

import { BREW_METHODS } from '@/lib/constants';
import type { BrewMethod } from '@/lib/types';

// Icon grid for choosing a brew method. Selection drives which brew parameter
// fields the form shows next.
export function BrewMethodPicker({
  value,
  onChange,
}: {
  value: BrewMethod | null;
  onChange: (m: BrewMethod) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {BREW_METHODS.map((m) => {
        const active = value === m.value;
        return (
          <button
            key={m.value}
            type="button"
            onClick={() => onChange(m.value)}
            className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-xs font-medium transition ${
              active
                ? 'border-accent bg-accent/15 text-accent'
                : 'border-border bg-surface text-muted hover:text-cream'
            }`}
          >
            <span className="text-xl leading-none">{m.icon}</span>
            {m.label}
          </button>
        );
      })}
    </div>
  );
}
