'use server';

import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/session';
import type { BrewMethod, Processing, RoastLevel } from '@/lib/types';

// Server actions for the mutating flows. Every write goes through requireUser
// so RLS always sees an authenticated caller scoped to their own rows.

export interface NewCoffeeInput {
  name: string;
  roaster_name?: string | null;
  origin_country?: string | null;
  origin_region?: string | null;
  varietal?: string | null;
  processing?: Processing | null;
  roast_level?: RoastLevel | null;
  roaster_flavor_notes?: string[];
}

// Adds a user contributed coffee to the shared database and returns its id so
// the tasting form can attach a note to it immediately.
export async function addCoffee(input: NewCoffeeInput): Promise<{ id: string }> {
  const { supabase, user } = await requireUser();

  const { data, error } = await supabase
    .from('coffees')
    .insert({
      added_by: user.id,
      is_system: false,
      name: input.name.trim(),
      roaster_name: input.roaster_name?.trim() || null,
      origin_country: input.origin_country?.trim() || null,
      origin_region: input.origin_region?.trim() || null,
      varietal: input.varietal?.trim() || null,
      processing: input.processing || null,
      roast_level: input.roast_level || null,
      roaster_flavor_notes: input.roaster_flavor_notes ?? [],
    })
    .select('id')
    .single();

  if (error) throw new Error(error.message);
  revalidatePath('/coffees');
  return { id: data.id };
}

export interface TastingInput {
  coffee_id: string;
  brew_method?: BrewMethod | null;
  grind_size?: string | null;
  water_temp_c?: number | null;
  dose_g?: number | null;
  yield_g?: number | null;
  brew_time_seconds?: number | null;
  overall_rating?: number | null;
  aroma?: number | null;
  acidity?: number | null;
  sweetness?: number | null;
  body?: number | null;
  finish?: number | null;
  balance?: number | null;
  flavor_tags?: string[];
  free_notes?: string | null;
  ai_vocabulary_help?: string | null;
  would_buy_again?: boolean | null;
}

export async function saveTastingNote(input: TastingInput): Promise<{ id: string }> {
  const { supabase, user } = await requireUser();

  const { data, error } = await supabase
    .from('tasting_notes')
    .insert({
      user_id: user.id,
      coffee_id: input.coffee_id,
      brew_method: input.brew_method || null,
      grind_size: input.grind_size || null,
      water_temp_c: input.water_temp_c ?? null,
      dose_g: input.dose_g ?? null,
      yield_g: input.yield_g ?? null,
      brew_time_seconds: input.brew_time_seconds ?? null,
      overall_rating: input.overall_rating ?? null,
      aroma: input.aroma ?? null,
      acidity: input.acidity ?? null,
      sweetness: input.sweetness ?? null,
      body: input.body ?? null,
      finish: input.finish ?? null,
      balance: input.balance ?? null,
      flavor_tags: input.flavor_tags ?? [],
      free_notes: input.free_notes?.trim() || null,
      ai_vocabulary_help: input.ai_vocabulary_help || null,
      would_buy_again: input.would_buy_again ?? null,
    })
    .select('id')
    .single();

  if (error) throw new Error(error.message);
  revalidatePath('/journal');
  revalidatePath(`/coffees/${input.coffee_id}`);
  return { id: data.id };
}

export async function deleteTastingNote(id: string): Promise<void> {
  const { supabase } = await requireUser();
  const { error } = await supabase.from('tasting_notes').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/journal');
}

export interface PreferencesInput {
  preferred_brew_methods: string[];
  preferred_roast_levels: string[];
  preferred_origins: string[];
  flavor_preference: string[];
  equipment: string[];
}

export async function savePreferences(input: PreferencesInput): Promise<void> {
  const { supabase, user } = await requireUser();
  const { error } = await supabase.from('user_preferences').upsert({
    user_id: user.id,
    updated_at: new Date().toISOString(),
    preferred_brew_methods: input.preferred_brew_methods,
    preferred_roast_levels: input.preferred_roast_levels,
    preferred_origins: input.preferred_origins,
    flavor_preference: input.flavor_preference,
    equipment: input.equipment,
  });
  if (error) throw new Error(error.message);
  revalidatePath('/settings');
}
