'use client';

import { useState } from 'react';
import { FlavorWheel } from '@/components/flavor/FlavorWheel';
import { FlavorChips } from '@/components/flavor/FlavorChips';

// A standalone playground for the flavour wheel. Useful for learning the
// vocabulary without committing to a tasting, and reachable when signed out.
export default function WheelPage() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(tag: string) {
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-cream">The SCA flavour wheel</h1>
      <p className="mt-2 text-sm text-muted">
        This is the Specialty Coffee Association&rsquo;s Coffee Taster&rsquo;s Flavour Wheel. Start
        broad with a family, then work outward to the exact descriptor. Explore freely, nothing is
        saved here.
      </p>

      <div className="card mt-6 p-5">
        <FlavorWheel selected={selected} onToggle={toggle} />
      </div>

      {selected.length ? (
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <p className="stat-label">Your picks</p>
            <button
              onClick={() => setSelected([])}
              className="text-xs text-muted hover:text-cream"
            >
              Clear
            </button>
          </div>
          <div className="mt-2">
            <FlavorChips tags={selected} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
