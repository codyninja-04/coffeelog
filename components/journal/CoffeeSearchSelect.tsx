'use client';

import { useEffect, useRef, useState } from 'react';
import { addCoffee } from '@/app/actions';
import { PROCESSING_METHODS, ROAST_LEVELS } from '@/lib/constants';
import { humanize } from '@/lib/format';
import type { Processing, RoastLevel } from '@/lib/types';

// The coffee a tasting attaches to, carrying just enough context for the
// vocabulary helper and the summary line.
export interface SelectedCoffee {
  id: string;
  name: string;
  roaster_name: string | null;
  origin_country: string | null;
  origin_region: string | null;
  varietal: string | null;
  processing: string | null;
  roast_level: string | null;
  roaster_flavor_notes: string[];
}

// Live search against the coffee database with an inline "add new" fallback so
// a tasting is never blocked by a missing bean.
export function CoffeeSearchSelect({
  value,
  onSelect,
}: {
  value: SelectedCoffee | null;
  onSelect: (c: SelectedCoffee | null) => void;
}) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<SelectedCoffee[]>([]);
  const [open, setOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const res = await fetch(`/api/coffees/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.coffees ?? []);
    }, 200);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [q, open]);

  if (value) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-accent/50 bg-accent/10 p-4">
        <div>
          <p className="font-display text-lg font-bold text-cream">{value.name}</p>
          <p className="text-sm text-muted">
            {[value.roaster_name, value.origin_country].filter(Boolean).join(' · ') ||
              'No details'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="text-sm text-muted hover:text-cream"
        >
          Change
        </button>
      </div>
    );
  }

  if (adding) {
    return <AddCoffeeInline onCancel={() => setAdding(false)} onAdded={onSelect} initialName={q} />;
  }

  return (
    <div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => setOpen(true)}
        placeholder="Search a coffee by name, roaster or origin…"
        className="text-input"
      />
      {open ? (
        <div className="mt-2 overflow-hidden rounded-xl border border-border bg-surface">
          {results.length ? (
            results.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  onSelect(c);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between border-b border-border px-4 py-2.5 text-left last:border-0 hover:bg-raised"
              >
                <span>
                  <span className="font-medium text-cream">{c.name}</span>
                  <span className="ml-2 text-sm text-muted">
                    {[c.roaster_name, c.origin_country].filter(Boolean).join(' · ')}
                  </span>
                </span>
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-muted">No matches yet.</p>
          )}
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="w-full border-t border-border bg-raised px-4 py-2.5 text-left text-sm font-semibold text-accent hover:bg-border/40"
          >
            + Add a new coffee{q ? ` "${q}"` : ''}
          </button>
        </div>
      ) : null}
    </div>
  );
}

// Compact form for contributing a coffee that is not in the database yet.
function AddCoffeeInline({
  initialName,
  onCancel,
  onAdded,
}: {
  initialName: string;
  onCancel: () => void;
  onAdded: (c: SelectedCoffee) => void;
}) {
  const [name, setName] = useState(initialName);
  const [roaster, setRoaster] = useState('');
  const [origin, setOrigin] = useState('');
  const [varietal, setVarietal] = useState('');
  const [processing, setProcessing] = useState<Processing | ''>('');
  const [roast, setRoast] = useState<RoastLevel | ''>('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    if (!name.trim()) {
      setError('A name is required');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const { id } = await addCoffee({
        name,
        roaster_name: roaster || null,
        origin_country: origin || null,
        varietal: varietal || null,
        processing: processing || null,
        roast_level: roast || null,
      });
      onAdded({
        id,
        name: name.trim(),
        roaster_name: roaster || null,
        origin_country: origin || null,
        origin_region: null,
        varietal: varietal || null,
        processing: processing || null,
        roast_level: roast || null,
        roaster_flavor_notes: [],
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the coffee');
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
      <p className="text-sm font-semibold text-cream">Add a new coffee</p>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Coffee name" className="text-input" />
      <input value={roaster} onChange={(e) => setRoaster(e.target.value)} placeholder="Roaster" className="text-input" />
      <div className="grid grid-cols-2 gap-2">
        <input value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="Origin country" className="text-input" />
        <input value={varietal} onChange={(e) => setVarietal(e.target.value)} placeholder="Varietal" className="text-input" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select value={processing} onChange={(e) => setProcessing(e.target.value as Processing)} className="select-input">
          <option value="">Process…</option>
          {PROCESSING_METHODS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        <select value={roast} onChange={(e) => setRoast(e.target.value as RoastLevel)} className="select-input">
          <option value="">Roast…</option>
          {ROAST_LEVELS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
      {error ? <p className="text-sm text-low">{error}</p> : null}
      <div className="flex gap-2">
        <button type="button" onClick={save} disabled={saving} className="btn-primary flex-1">
          {saving ? 'Saving…' : 'Add and select'}
        </button>
        <button type="button" onClick={onCancel} className="btn-ghost">
          Cancel
        </button>
      </div>
      <p className="text-xs text-muted/70">{humanize('added_by_you')} · shared to the public database</p>
    </div>
  );
}
