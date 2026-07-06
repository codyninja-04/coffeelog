// The SCA Coffee Taster's Flavor Wheel, modelled as three rings: main category
// -> subcategory -> specific descriptors. Colours follow the SCA scheme so the
// interactive wheel and the flavour chips read the same everywhere.

export interface WheelCategory {
  color: string;
  subcategories: Record<string, string[]>;
}

export const FLAVOR_WHEEL: Record<string, WheelCategory> = {
  fruity: {
    color: '#E8A838',
    subcategories: {
      berry: ['blackberry', 'raspberry', 'blueberry', 'strawberry'],
      dried_fruit: ['raisin', 'prune'],
      other_fruit: [
        'coconut',
        'cherry',
        'pomegranate',
        'pineapple',
        'grape',
        'apple',
        'peach',
        'pear',
      ],
      citrus_fruit: ['grapefruit', 'orange', 'lemon', 'lime'],
    },
  },
  sour_fermented: {
    color: '#C8A828',
    subcategories: {
      sour: [
        'sour_aromatics',
        'acetic_acid',
        'butyric_acid',
        'isovaleric_acid',
        'citric_acid',
        'malic_acid',
      ],
      alcohol_fermented: ['winey', 'whiskey', 'fermented', 'overripe'],
    },
  },
  green_vegetative: {
    color: '#78B828',
    subcategories: {
      olive_oil: [],
      raw: [],
      green_vegetative: [
        'under_ripe',
        'peapod',
        'fresh',
        'dark_green',
        'vegetative',
        'hay_like',
        'herb_like',
      ],
      beany: [],
    },
  },
  floral: {
    color: '#E878B8',
    subcategories: {
      black_tea: [],
      floral: ['chamomile', 'rose', 'jasmine'],
    },
  },
  sweet: {
    color: '#D85828',
    subcategories: {
      brown_sugar: ['molasses', 'maple_syrup', 'caramelized', 'honey'],
      vanilla: ['vanilla', 'vanillin'],
      overall_sweet: [],
      sweet_aromatics: [],
    },
  },
  nutty_cocoa: {
    color: '#785830',
    subcategories: {
      nutty: ['peanuts', 'hazelnut', 'almond'],
      cocoa: ['chocolate', 'dark_chocolate'],
    },
  },
  spices: {
    color: '#B85828',
    subcategories: {
      pungent: [],
      pepper: [],
      brown_spice: ['anise', 'nutmeg', 'cinnamon', 'clove'],
    },
  },
  roasted: {
    color: '#485828',
    subcategories: {
      pipe_tobacco: [],
      tobacco: [],
      burnt: ['acrid', 'ashy', 'smoky', 'brown_roast'],
      cereal: ['grain', 'malt'],
    },
  },
};

export type FlavorCategory = keyof typeof FLAVOR_WHEEL;
export type FlavorTag = string;

// Ordered list of the eight main categories, handy for laying out the wheel.
export const CATEGORY_ORDER = Object.keys(FLAVOR_WHEEL) as FlavorCategory[];

// Every selectable tag. A category or subcategory with no children is itself a
// selectable leaf (e.g. 'black_tea', 'olive_oil'), matching how the SCA wheel
// lets you stop at any ring.
export interface FlavorLeaf {
  tag: string;
  category: FlavorCategory;
  subcategory: string;
  color: string;
}

export const ALL_LEAVES: FlavorLeaf[] = CATEGORY_ORDER.flatMap((category) => {
  const cat = FLAVOR_WHEEL[category];
  return Object.entries(cat.subcategories).flatMap(([sub, tags]) => {
    if (tags.length === 0) {
      return [{ tag: sub, category, subcategory: sub, color: cat.color }];
    }
    return tags.map((tag) => ({ tag, category, subcategory: sub, color: cat.color }));
  });
});

const LEAF_BY_TAG = new Map(ALL_LEAVES.map((l) => [l.tag, l]));

// The SCA colour for a given tag, falling back to a neutral if it is a free
// form tag the user typed themselves.
export function colorForTag(tag: string): string {
  return LEAF_BY_TAG.get(tag)?.color ?? '#A89070';
}

export function categoryForTag(tag: string): FlavorCategory | null {
  return LEAF_BY_TAG.get(tag)?.category ?? null;
}

// Counts how many selected tags fall into each main category. Used to shade the
// radar and summarise a coffee's profile.
export function categoryBreakdown(tags: string[]): Record<FlavorCategory, number> {
  const out = Object.fromEntries(CATEGORY_ORDER.map((c) => [c, 0])) as Record<
    FlavorCategory,
    number
  >;
  for (const tag of tags) {
    const cat = categoryForTag(tag);
    if (cat) out[cat] += 1;
  }
  return out;
}
