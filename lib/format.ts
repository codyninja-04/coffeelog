// Small presentation helpers. Pure functions, no imports, safe on client or
// server.

// 'stone_fruit' -> 'Stone Fruit', 'v60' -> 'V60'
export function humanize(value: string | null | undefined): string {
  if (!value) return '';
  const special: Record<string, string> = { v60: 'V60' };
  if (special[value]) return special[value];
  return value
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-SG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatRelative(iso: string | null | undefined): string {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return formatDate(iso);
}

// Espresso ratio, e.g. 18g in / 36g out -> "1:2.0". Returns null if we cannot
// compute a sensible ratio.
export function brewRatio(dose: number | null, yieldG: number | null): string | null {
  if (!dose || !yieldG || dose <= 0) return null;
  return `1:${(yieldG / dose).toFixed(1)}`;
}

export function formatSeconds(total: number | null | undefined): string {
  if (!total && total !== 0) return '';
  if (total == null) return '';
  const m = Math.floor(total / 60);
  const s = total % 60;
  if (m === 0) return `${s}s`;
  return `${m}m ${s.toString().padStart(2, '0')}s`;
}

// Maps a 1-5 score to one of the three rating colours.
export function ratingColor(score: number | null | undefined): string {
  if (!score) return 'var(--muted)';
  if (score <= 2) return '#DC2626';
  if (score === 3) return '#F59E0B';
  return '#22C55E';
}

export function priceLabel(pricePer100g: number | null | undefined): string | null {
  if (pricePer100g == null) return null;
  return `S$${pricePer100g.toFixed(2)} / 100g`;
}
