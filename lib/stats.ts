import { PALATE_DIMENSIONS } from '@/lib/constants';
import type { PalateScores, TastingNote } from '@/lib/types';

// Averages the six palate dimensions across a set of tastings, ignoring nulls
// per dimension so a partly scored note still contributes what it has.
export function averagePalate(notes: TastingNote[]): PalateScores {
  const out = {} as PalateScores;
  for (const d of PALATE_DIMENSIONS) {
    const vals = notes.map((n) => n[d.key]).filter((v): v is number => v != null && v > 0);
    out[d.key] = vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null;
  }
  return out;
}

// Most common flavour tags across a set of tastings, most frequent first.
export function topFlavorTags(notes: TastingNote[], limit = 8): string[] {
  const counts = new Map<string, number>();
  for (const n of notes) {
    for (const tag of n.flavor_tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag]) => tag);
}

export function averageOverall(notes: TastingNote[]): number | null {
  const rated = notes.map((n) => n.overall_rating).filter((v): v is number => v != null);
  if (!rated.length) return null;
  return Math.round((rated.reduce((a, b) => a + b, 0) / rated.length) * 10) / 10;
}
