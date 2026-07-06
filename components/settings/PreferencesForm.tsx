'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { savePreferences } from '@/app/actions';
import {
  BREW_METHODS,
  EQUIPMENT_OPTIONS,
  FLAVOR_FAMILIES,
  ROAST_LEVELS,
} from '@/lib/constants';
import { humanize } from '@/lib/format';
import type { UserPreferences } from '@/lib/types';

// Standing preferences that colour recommendations and the vocabulary helper.
// Everything is a multi select of pills so the whole thing saves in one tap.
export function PreferencesForm({ initial }: { initial: UserPreferences | null }) {
  const router = useRouter();
  const [brews, setBrews] = useState<string[]>(initial?.preferred_brew_methods ?? []);
  const [roasts, setRoasts] = useState<string[]>(initial?.preferred_roast_levels ?? []);
  const [origins, setOrigins] = useState<string>((initial?.preferred_origins ?? []).join(', '));
  const [flavors, setFlavors] = useState<string[]>(initial?.flavor_preference ?? []);
  const [equipment, setEquipment] = useState<string[]>(initial?.equipment ?? []);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function toggle(list: string[], set: (v: string[]) => void, value: string) {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
    setSaved(false);
  }

  async function save() {
    setSaving(true);
    setSaved(false);
    await savePreferences({
      preferred_brew_methods: brews,
      preferred_roast_levels: roasts,
      preferred_origins: origins
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean),
      flavor_preference: flavors,
      equipment,
    });
    setSaving(false);
    setSaved(true);
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <Group title="Preferred brew methods">
        <div className="flex flex-wrap gap-2">
          {BREW_METHODS.filter((m) => m.value !== 'other').map((m) => (
            <Pill key={m.value} on={brews.includes(m.value)} onClick={() => toggle(brews, setBrews, m.value)}>
              {m.icon} {m.label}
            </Pill>
          ))}
        </div>
      </Group>

      <Group title="Preferred roast levels">
        <div className="flex flex-wrap gap-2">
          {ROAST_LEVELS.map((r) => (
            <Pill key={r.value} on={roasts.includes(r.value)} onClick={() => toggle(roasts, setRoasts, r.value)}>
              {r.label}
            </Pill>
          ))}
        </div>
      </Group>

      <Group title="Flavour leanings">
        <div className="flex flex-wrap gap-2">
          {FLAVOR_FAMILIES.map((f) => (
            <Pill key={f} on={flavors.includes(f)} onClick={() => toggle(flavors, setFlavors, f)}>
              {humanize(f)}
            </Pill>
          ))}
        </div>
      </Group>

      <Group title="Home equipment">
        <div className="flex flex-wrap gap-2">
          {EQUIPMENT_OPTIONS.map((e) => (
            <Pill key={e} on={equipment.includes(e)} onClick={() => toggle(equipment, setEquipment, e)}>
              {e}
            </Pill>
          ))}
        </div>
      </Group>

      <Group title="Origins you reach for">
        <input
          value={origins}
          onChange={(e) => {
            setOrigins(e.target.value);
            setSaved(false);
          }}
          placeholder="Ethiopia, Kenya, Colombia…"
          className="text-input"
        />
        <p className="mt-1 text-xs text-muted">Comma separated.</p>
      </Group>

      <div className="flex items-center gap-3">
        <button onClick={save} disabled={saving} className="btn-primary">
          {saving ? 'Saving…' : 'Save preferences'}
        </button>
        {saved ? <span className="text-sm text-high">Saved</span> : null}
      </div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 font-display text-lg font-bold text-cream">{title}</p>
      {children}
    </div>
  );
}

function Pill({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className={`chip ${on ? 'chip-active' : ''}`}>
      {children}
    </button>
  );
}
