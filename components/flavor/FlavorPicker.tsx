'use client';

import { useState } from 'react';
import { FlavorWheel } from './FlavorWheel';
import {
  CATEGORY_ORDER,
  FLAVOR_WHEEL,
  colorForTag,
} from '@/lib/flavor-wheel/sca-wheel';
import { humanize } from '@/lib/format';

// The full flavour selection experience: the interactive wheel up top, a
// browsable list of every descriptor grouped by family below it, and the
// current selection shown as removable chips. All three share one state so a
// tap on the wheel and a tap in the list stay in sync.
export function FlavorPicker({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (tags: string[]) => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  function toggle(tag: string) {
    if (selected.includes(tag)) {
      onChange(selected.filter((t) => t !== tag));
    } else {
      onChange([...selected, tag]);
    }
  }

  return (
    <div className="space-y-5">
      <FlavorWheel selected={selected} onToggle={toggle} />

      {selected.length > 0 ? (
        <div className="rounded-xl border border-border bg-surface p-3">
          <p className="stat-label mb-2">Selected ({selected.length})</p>
          <div className="flex flex-wrap gap-1.5">
            {selected.map((tag) => {
              const color = colorForTag(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggle(tag)}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: `${color}22`, color, border: `1px solid ${color}55` }}
                >
                  {humanize(tag)}
                  <span aria-hidden className="text-cream/70">×</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="space-y-2">
        <p className="stat-label">Or browse by family</p>
        {CATEGORY_ORDER.map((category) => {
          const cat = FLAVOR_WHEEL[category];
          const open = expanded === category;
          const leaves = Object.entries(cat.subcategories).flatMap(([sub, tags]) =>
            tags.length ? tags : [sub]
          );
          const count = leaves.filter((t) => selected.includes(t)).length;
          return (
            <div key={category} className="overflow-hidden rounded-xl border border-border">
              <button
                type="button"
                onClick={() => setExpanded(open ? null : category)}
                className="flex w-full items-center justify-between bg-surface px-4 py-2.5 text-left"
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-cream">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  {humanize(category)}
                </span>
                <span className="text-xs text-muted">
                  {count ? `${count} picked` : ''} {open ? '▲' : '▼'}
                </span>
              </button>
              {open ? (
                <div className="flex flex-wrap gap-1.5 bg-background/40 p-3">
                  {leaves.map((tag) => {
                    const on = selected.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggle(tag)}
                        className={`chip ${on ? 'chip-active' : ''}`}
                      >
                        {humanize(tag)}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
