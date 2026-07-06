'use client';

import { ratingColor } from '@/lib/format';

// A 1-5 slider for a single palate dimension. Zero means not scored yet, shown
// muted. The thumb and readout pick up the rating colour.
export function RatingSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-medium text-cream">{label}</span>
        <span
          className="text-sm font-bold tabular-nums"
          style={{ color: value ? ratingColor(value) : 'var(--muted)' }}
        >
          {value ? value : '–'}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={5}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
        aria-label={label}
      />
    </div>
  );
}
