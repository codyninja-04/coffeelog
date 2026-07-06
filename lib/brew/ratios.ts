import type { BrewMethod } from '@/lib/types';

// Sensible starting ratios and parameters per brew method, used by the brew
// ratio calculator. These are widely taught third wave defaults, a jumping off
// point rather than gospel.

export interface BrewGuide {
  ratio: number; // grams of water per gram of coffee
  waterTempC: [number, number];
  grind: string;
  note: string;
}

export const BREW_GUIDES: Partial<Record<BrewMethod, BrewGuide>> = {
  espresso: {
    ratio: 2,
    waterTempC: [92, 94],
    grind: 'fine',
    note: 'A 1:2 ratio in about 25 to 30 seconds is the classic modern shot.',
  },
  v60: {
    ratio: 16,
    waterTempC: [92, 96],
    grind: 'medium-fine',
    note: 'Bloom with twice the coffee weight in water for 30 to 45 seconds, then pour in stages.',
  },
  aeropress: {
    ratio: 14,
    waterTempC: [80, 90],
    grind: 'medium-fine',
    note: 'Lower temperatures tame acidity. Try inverted for more contact time.',
  },
  chemex: {
    ratio: 16,
    waterTempC: [93, 96],
    grind: 'medium-coarse',
    note: 'The thick filter slows flow, so grind a touch coarser than a V60.',
  },
  french_press: {
    ratio: 15,
    waterTempC: [92, 96],
    grind: 'coarse',
    note: 'Steep four minutes, break the crust, skim, then plunge gently.',
  },
  moka_pot: {
    ratio: 10,
    waterTempC: [99, 100],
    grind: 'fine',
    note: 'Preheat the water and pull it off the heat the moment it gurgles.',
  },
  cold_brew: {
    ratio: 8,
    waterTempC: [20, 24],
    grind: 'coarse',
    note: 'Steep 12 to 18 hours at room temperature or in the fridge, then dilute to taste.',
  },
  siphon: {
    ratio: 15,
    waterTempC: [90, 93],
    grind: 'medium',
    note: 'Aim for a total brew of around 90 seconds once the water rises.',
  },
  drip: {
    ratio: 16,
    waterTempC: [92, 96],
    grind: 'medium',
    note: 'Batch brewers vary, so weigh a batch and adjust the grind to hit the ratio.',
  },
};

export interface BrewResult {
  coffeeG: number;
  waterG: number;
  ratioLabel: string;
  guide: BrewGuide;
}

// Given a method and a target cup size (in grams of water), work back to the
// dose. Falls back to a pour over style ratio when a method has no guide.
export function calculateBrew(method: BrewMethod, waterG: number): BrewResult | null {
  const guide = BREW_GUIDES[method];
  if (!guide) return null;
  const coffeeG = Math.round((waterG / guide.ratio) * 10) / 10;
  return {
    coffeeG,
    waterG,
    ratioLabel: `1:${guide.ratio}`,
    guide,
  };
}
