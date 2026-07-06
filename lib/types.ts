// Shared domain types. These mirror the Supabase schema in
// supabase/migrations/001_initial_schema.sql. Kept hand written rather than
// generated so the shape stays readable next to the components that use it.

export type Processing =
  | 'washed'
  | 'natural'
  | 'honey'
  | 'anaerobic'
  | 'wet_hulled'
  | 'other';

export type RoastLevel =
  | 'light'
  | 'light_medium'
  | 'medium'
  | 'medium_dark'
  | 'dark';

export type BrewMethod =
  | 'espresso'
  | 'v60'
  | 'aeropress'
  | 'chemex'
  | 'french_press'
  | 'moka_pot'
  | 'cold_brew'
  | 'siphon'
  | 'drip'
  | 'cortado'
  | 'cappuccino'
  | 'flat_white'
  | 'other';

export interface Roaster {
  id: string;
  name: string;
  city: string;
  country: string;
  website: string | null;
  instagram: string | null;
  is_sg_based: boolean;
  speciality: string | null;
}

export interface Coffee {
  id: string;
  added_by: string | null;
  created_at: string;
  name: string;
  roaster_id: string | null;
  roaster_name: string | null;
  origin_country: string | null;
  origin_region: string | null;
  varietal: string | null;
  processing: Processing | null;
  elevation_m: number | null;
  harvest_year: number | null;
  roast_level: RoastLevel | null;
  roast_date: string | null;
  price_per_100g: number | null;
  bag_size_g: number | null;
  roaster_flavor_notes: string[];
  is_system: boolean;
  // Joined on read for convenience.
  roaster?: Roaster | null;
}

// The six palate dimensions scored 1-5, used by the sliders and radar chart.
export interface PalateScores {
  aroma: number | null;
  acidity: number | null;
  sweetness: number | null;
  body: number | null;
  finish: number | null;
  balance: number | null;
}

export interface TastingNote extends PalateScores {
  id: string;
  user_id: string;
  coffee_id: string;
  tasted_at: string;
  brew_method: BrewMethod | null;
  grind_size: string | null;
  water_temp_c: number | null;
  dose_g: number | null;
  yield_g: number | null;
  brew_time_seconds: number | null;
  overall_rating: number | null;
  flavor_tags: string[];
  free_notes: string | null;
  ai_vocabulary_help: string | null;
  photo_url: string | null;
  would_buy_again: boolean | null;
  // Joined on read.
  coffee?: Coffee | null;
}

export interface UserPreferences {
  user_id: string;
  updated_at: string;
  preferred_brew_methods: string[];
  preferred_roast_levels: string[];
  preferred_origins: string[];
  flavor_preference: string[] | null;
  equipment: string[] | null;
}

// Shape Claude returns from the flavor vocabulary helper.
export interface VocabularyHelp {
  suggested_tags: string[];
  vocabulary_explanation: string;
  brew_tip: string | null;
}
