'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveTastingNote } from '@/app/actions';
import { BrewMethodPicker } from './BrewMethodPicker';
import { CoffeeSearchSelect, type SelectedCoffee } from './CoffeeSearchSelect';
import { RatingSlider } from './RatingSlider';
import { StarRating } from './StarRating';
import { VocabHelper } from './VocabHelper';
import { FlavorPicker } from '@/components/flavor/FlavorPicker';
import { BREW_METHODS, GRIND_SIZES, PALATE_DIMENSIONS } from '@/lib/constants';
import { brewRatio, humanize } from '@/lib/format';
import type { BrewMethod } from '@/lib/types';

type Scores = Record<(typeof PALATE_DIMENSIONS)[number]['key'], number>;

const EMPTY_SCORES: Scores = {
  aroma: 0,
  acidity: 0,
  sweetness: 0,
  body: 0,
  finish: 0,
  balance: 0,
};

// The full tasting note flow. One client component holds all the state so the
// wheel, the sliders and Claude's suggestions can all read and write the same
// selection.
export function TastingForm() {
  const router = useRouter();

  const [coffee, setCoffee] = useState<SelectedCoffee | null>(null);
  const [method, setMethod] = useState<BrewMethod | null>(null);
  const [grind, setGrind] = useState('');
  const [temp, setTemp] = useState('');
  const [dose, setDose] = useState('');
  const [yieldG, setYieldG] = useState('');
  const [time, setTime] = useState('');
  const [overall, setOverall] = useState(0);
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES);
  const [tags, setTags] = useState<string[]>([]);
  const [freeNotes, setFreeNotes] = useState('');
  const [aiHelp, setAiHelp] = useState('');
  const [buyAgain, setBuyAgain] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEspresso = method ? BREW_METHODS.find((m) => m.value === method)?.espresso : false;
  const ratio = isEspresso ? brewRatio(Number(dose) || null, Number(yieldG) || null) : null;

  function num(v: string): number | null {
    const n = Number(v);
    return v.trim() === '' || Number.isNaN(n) ? null : n;
  }

  async function submit() {
    if (!coffee) {
      setError('Pick a coffee first');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await saveTastingNote({
        coffee_id: coffee.id,
        brew_method: method,
        grind_size: grind || null,
        water_temp_c: num(temp),
        dose_g: num(dose),
        yield_g: num(yieldG),
        brew_time_seconds: num(time),
        overall_rating: overall || null,
        aroma: scores.aroma || null,
        acidity: scores.acidity || null,
        sweetness: scores.sweetness || null,
        body: scores.body || null,
        finish: scores.finish || null,
        balance: scores.balance || null,
        flavor_tags: tags,
        free_notes: freeNotes || null,
        ai_vocabulary_help: aiHelp || null,
        would_buy_again: buyAgain,
      });
      router.push('/journal');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the tasting');
      setSaving(false);
    }
  }

  function addTags(incoming: string[]) {
    setTags((prev) => Array.from(new Set([...prev, ...incoming])));
  }

  return (
    <div className="space-y-8">
      <Section title="Coffee" step={1}>
        <CoffeeSearchSelect value={coffee} onSelect={setCoffee} />
      </Section>

      <Section title="Brew" step={2}>
        <BrewMethodPicker value={method} onChange={setMethod} />
        {method ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Field label="Grind">
              <select value={grind} onChange={(e) => setGrind(e.target.value)} className="select-input">
                <option value="">Grind…</option>
                {GRIND_SIZES.map((g) => (
                  <option key={g} value={g}>
                    {humanize(g)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Water °C">
              <input type="number" value={temp} onChange={(e) => setTemp(e.target.value)} placeholder="93" className="text-input" />
            </Field>
            <Field label="Dose (g)">
              <input type="number" value={dose} onChange={(e) => setDose(e.target.value)} placeholder="18" className="text-input" />
            </Field>
            {isEspresso ? (
              <Field label="Yield (g)">
                <input type="number" value={yieldG} onChange={(e) => setYieldG(e.target.value)} placeholder="36" className="text-input" />
              </Field>
            ) : null}
            <Field label="Time (sec)">
              <input type="number" value={time} onChange={(e) => setTime(e.target.value)} placeholder="28" className="text-input" />
            </Field>
            {ratio ? (
              <div className="flex flex-col justify-end">
                <span className="stat-label">Ratio</span>
                <span className="font-display text-xl font-bold text-accent">{ratio}</span>
              </div>
            ) : null}
          </div>
        ) : null}
      </Section>

      <Section title="Score the cup" step={3}>
        <div className="mb-6 flex flex-col items-center gap-2">
          <span className="stat-label">Overall</span>
          <StarRating value={overall} onChange={setOverall} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {PALATE_DIMENSIONS.map((d) => (
            <RatingSlider
              key={d.key}
              label={d.label}
              value={scores[d.key]}
              onChange={(v) => setScores((s) => ({ ...s, [d.key]: v }))}
            />
          ))}
        </div>
      </Section>

      <Section title="Flavour" step={4}>
        <FlavorPicker selected={tags} onChange={setTags} />
      </Section>

      <Section title="In your own words" step={5}>
        <textarea
          value={freeNotes}
          onChange={(e) => setFreeNotes(e.target.value)}
          rows={4}
          placeholder="Tastes bright and juicy, a bit like biting into an orange, with something floral on the finish…"
          className="text-input resize-none"
        />
        <div className="mt-3">
          <VocabHelper
            description={freeNotes}
            context={{
              origin: coffee?.origin_country || '',
              processing: coffee?.processing || '',
              roastLevel: coffee?.roast_level || '',
              roasterNotes: coffee?.roaster_flavor_notes || [],
            }}
            onAddTags={addTags}
            onExplanation={setAiHelp}
          />
        </div>
      </Section>

      <Section title="Verdict" step={6}>
        <p className="mb-2 text-sm text-muted">Would you buy this coffee again?</p>
        <div className="flex gap-2">
          {[
            { label: 'Yes', val: true },
            { label: 'No', val: false },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setBuyAgain(buyAgain === opt.val ? null : opt.val)}
              className={`chip ${buyAgain === opt.val ? 'chip-active' : ''}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </Section>

      {error ? (
        <p className="rounded-xl border border-low/40 bg-low/10 p-3 text-sm text-low">{error}</p>
      ) : null}

      <button onClick={submit} disabled={saving} className="btn-primary w-full">
        {saving ? 'Saving…' : 'Save tasting note'}
      </button>
    </div>
  );
}

function Section({
  title,
  step,
  children,
}: {
  title: string;
  step: number;
  children: React.ReactNode;
}) {
  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent">
          {step}
        </span>
        <h2 className="font-display text-lg font-bold text-cream">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
    </div>
  );
}
