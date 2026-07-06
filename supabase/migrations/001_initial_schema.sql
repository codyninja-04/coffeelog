-- CoffeeLog initial schema.
-- Public reference tables (origins, roasters, coffees) are readable by anyone.
-- A person's tasting notes and preferences are private, enforced by RLS.

create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm";

-- Coffee origin and variety data
create table origins (
  id uuid primary key default uuid_generate_v4(),
  country text not null,
  region text,
  elevation_m_min integer,
  elevation_m_max integer,
  common_varietals text[] default '{}',
  typical_flavor_notes text[] default '{}',     -- ['chocolate', 'stone_fruit', 'citrus']
  processing_methods text[] default '{}'
);

-- Roasters database (Singapore-focused + global)
create table roasters (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  city text not null,                           -- 'Singapore', 'Melbourne', 'Portland', etc.
  country text not null,
  website text,
  instagram text,
  is_sg_based boolean default false,
  speciality text                               -- what they're known for
);

-- Bean / coffee product records
create table coffees (
  id uuid primary key default uuid_generate_v4(),
  added_by uuid references auth.users(id),
  created_at timestamptz default now(),
  -- Identity
  name text not null,
  roaster_id uuid references roasters(id),
  roaster_name text,                            -- denormalized for user-added roasters
  -- Origin
  origin_country text,
  origin_region text,
  varietal text,                                -- 'Gesha', 'SL28', 'Bourbon', 'Typica', etc.
  processing text check (processing in ('washed', 'natural', 'honey', 'anaerobic', 'wet_hulled', 'other')),
  elevation_m integer,
  harvest_year integer,
  -- Roast
  roast_level text check (roast_level in ('light', 'light_medium', 'medium', 'medium_dark', 'dark')),
  roast_date date,
  -- Price & availability
  price_per_100g numeric,
  bag_size_g integer,
  -- Flavor notes (roaster's stated notes)
  roaster_flavor_notes text[] default '{}',
  -- Search
  search_vector tsvector generated always as (
    to_tsvector('english', name || ' ' || coalesce(origin_country, '') || ' ' || coalesce(varietal, '') || ' ' || array_to_string(roaster_flavor_notes, ' '))
  ) stored,
  is_system boolean default true                -- false = user-created
);

-- User's tasting journal
create table tasting_notes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  coffee_id uuid not null references coffees(id) on delete cascade,
  tasted_at timestamptz default now(),
  -- Brew method
  brew_method text check (brew_method in ('espresso', 'v60', 'aeropress', 'chemex', 'french_press', 'moka_pot', 'cold_brew', 'siphon', 'drip', 'cortado', 'cappuccino', 'flat_white', 'other')),
  grind_size text,                              -- 'fine', 'medium-fine', 'medium', 'coarse'
  water_temp_c integer,
  dose_g numeric,
  yield_g numeric,                              -- for espresso
  brew_time_seconds integer,
  -- Ratings
  overall_rating integer check (overall_rating between 1 and 5),
  aroma integer check (aroma between 1 and 5),
  acidity integer check (acidity between 1 and 5),
  sweetness integer check (sweetness between 1 and 5),
  body integer check (body between 1 and 5),
  finish integer check (finish between 1 and 5),
  balance integer check (balance between 1 and 5),
  -- Flavor wheel selection (SCA categories)
  flavor_tags text[] default '{}',              -- from the SCA flavor wheel
  free_notes text,                              -- user's own words
  ai_vocabulary_help text,                      -- Claude's suggested flavor vocabulary
  -- Photo
  photo_url text,
  would_buy_again boolean
);

create table user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  updated_at timestamptz default now(),
  preferred_brew_methods text[] default '{}',
  preferred_roast_levels text[] default '{}',
  preferred_origins text[] default '{}',
  flavor_preference text[],                     -- ['fruity', 'chocolatey', 'nutty', 'floral']
  equipment text[]                              -- what they brew with at home
);

-- Indexes
create index idx_coffees_search on coffees using gin(search_vector);
create index idx_coffees_name_trgm on coffees using gin(name gin_trgm_ops);
create index idx_tastings_user on tasting_notes(user_id, tasted_at desc);
create index idx_tastings_coffee on tasting_notes(coffee_id, user_id);

-- RLS
alter table tasting_notes enable row level security;
alter table user_preferences enable row level security;
alter table coffees enable row level security;
alter table roasters enable row level security;
alter table origins enable row level security;

create policy "public_coffees" on coffees for select using (true);
create policy "public_roasters" on roasters for select using (true);
create policy "public_origins" on origins for select using (true);

-- Signed in users may contribute new coffees, and edit or remove ones they
-- added themselves. System rows stay read only.
create policy "insert_own_coffees" on coffees
  for insert with check (auth.uid() = added_by and is_system = false);
create policy "update_own_coffees" on coffees
  for update using (auth.uid() = added_by and is_system = false);
create policy "delete_own_coffees" on coffees
  for delete using (auth.uid() = added_by and is_system = false);

create policy "own_tastings" on tasting_notes for all using (auth.uid() = user_id);
create policy "own_preferences" on user_preferences for all using (auth.uid() = user_id);
