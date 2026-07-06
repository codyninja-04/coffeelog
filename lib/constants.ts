import type { BrewMethod, Processing, RoastLevel } from '@/lib/types';

// Human labels and light metadata for the enum values. Keeping the display
// strings here means a component never hard codes a label inline.

export const BREW_METHODS: { value: BrewMethod; label: string; icon: string; espresso: boolean }[] = [
  { value: 'espresso', label: 'Espresso', icon: '☕', espresso: true },
  { value: 'v60', label: 'V60', icon: '🫖', espresso: false },
  { value: 'aeropress', label: 'AeroPress', icon: '🧪', espresso: false },
  { value: 'chemex', label: 'Chemex', icon: '⏳', espresso: false },
  { value: 'french_press', label: 'French Press', icon: '🪣', espresso: false },
  { value: 'moka_pot', label: 'Moka Pot', icon: '🔥', espresso: false },
  { value: 'cold_brew', label: 'Cold Brew', icon: '🧊', espresso: false },
  { value: 'siphon', label: 'Siphon', icon: '⚗️', espresso: false },
  { value: 'drip', label: 'Batch Drip', icon: '💧', espresso: false },
  { value: 'cortado', label: 'Cortado', icon: '🥛', espresso: true },
  { value: 'cappuccino', label: 'Cappuccino', icon: '☁️', espresso: true },
  { value: 'flat_white', label: 'Flat White', icon: '🍶', espresso: true },
  { value: 'other', label: 'Other', icon: '❓', espresso: false },
];

export const BREW_METHOD_LABELS: Record<BrewMethod, string> = Object.fromEntries(
  BREW_METHODS.map((m) => [m.value, m.label])
) as Record<BrewMethod, string>;

export const ROAST_LEVELS: { value: RoastLevel; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'light_medium', label: 'Light Medium' },
  { value: 'medium', label: 'Medium' },
  { value: 'medium_dark', label: 'Medium Dark' },
  { value: 'dark', label: 'Dark' },
];

export const ROAST_LEVEL_LABELS: Record<RoastLevel, string> = Object.fromEntries(
  ROAST_LEVELS.map((r) => [r.value, r.label])
) as Record<RoastLevel, string>;

export const PROCESSING_METHODS: { value: Processing; label: string }[] = [
  { value: 'washed', label: 'Washed' },
  { value: 'natural', label: 'Natural' },
  { value: 'honey', label: 'Honey' },
  { value: 'anaerobic', label: 'Anaerobic' },
  { value: 'wet_hulled', label: 'Wet Hulled' },
  { value: 'other', label: 'Other' },
];

export const PROCESSING_LABELS: Record<Processing, string> = Object.fromEntries(
  PROCESSING_METHODS.map((p) => [p.value, p.label])
) as Record<Processing, string>;

export const GRIND_SIZES = [
  'extra-fine',
  'fine',
  'medium-fine',
  'medium',
  'medium-coarse',
  'coarse',
] as const;

// The six palate dimensions, in the order they appear on the form and radar.
export const PALATE_DIMENSIONS = [
  { key: 'aroma', label: 'Aroma' },
  { key: 'acidity', label: 'Acidity' },
  { key: 'sweetness', label: 'Sweetness' },
  { key: 'body', label: 'Body' },
  { key: 'finish', label: 'Finish' },
  { key: 'balance', label: 'Balance' },
] as const;

// High level flavour families the user can state as a standing preference.
export const FLAVOR_FAMILIES = [
  'fruity',
  'chocolatey',
  'nutty',
  'floral',
  'sweet',
  'spicy',
  'earthy',
  'winey',
] as const;

// Common home brewing kit for the preferences equipment picker.
export const EQUIPMENT_OPTIONS = [
  'Espresso machine',
  'V60',
  'AeroPress',
  'Chemex',
  'French Press',
  'Moka Pot',
  'Hand grinder',
  'Electric grinder',
  'Gooseneck kettle',
  'Scale',
] as const;

// The free tier caps saved tasting notes. Surfaced in the UI so the limit
// never surprises anyone.
export const FREE_TASTING_LIMIT = 30;
