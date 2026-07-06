# CoffeeLog

A specialty coffee tasting journal with a built in SCA flavour wheel, brew method tracker and bean origin database. Log what you drink, map it on the flavour wheel, track your brews and let Claude turn vague impressions into proper tasting vocabulary. Built with Singapore's third wave scene in mind, from the niche roasters in Tiong Bahru to the cafes in the CBD.

## What it does

- **Interactive SCA flavour wheel.** Tap through the Coffee Taster's Flavour Wheel from the eight broad families down to the exact descriptor. Every note you save builds your palate map.
- **Tasting journal.** Score a cup across aroma, acidity, sweetness, body, finish and balance, add an overall rating, tag the flavours and write it up in your own words.
- **Brew method tracker.** Espresso, V60, AeroPress, Chemex and more, with the dose, yield, temperature and time that produced the cup, plus the ratio worked out for you.
- **Bean database.** Coffees from Singapore roasters and beyond, searchable by name, roaster, origin or varietal. Missing one? Add it while you log.
- **Claude vocabulary help.** Describe a cup plainly and get SCA aligned language back, plus a brew tip when something reads off, like astringency pointing at over extraction.
- **Coffee profiles.** Details, your own tasting history with an averaged palate radar, and a side by side comparison against anything else you have scored.
- **Brew ratio calculator.** Pick a method and a cup size and get the dose, temperature and grind starting point.

## Tech stack

- **Framework:** Next.js 14 (App Router, PWA)
- **Language:** TypeScript (strict)
- **Database:** Supabase (PostgreSQL with row level security)
- **Auth:** Supabase Auth with Google OAuth
- **AI:** Claude API for flavour vocabulary help
- **Charts:** Recharts, radar for the palate profile
- **Styling:** Tailwind CSS

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template and fill it in:

   ```bash
   cp .env.local.example .env.local
   ```

   You will need a Supabase project (URL, anon key, service role key), an Anthropic API key, and your app URL.

3. Run the migrations in `supabase/migrations` against your Supabase project, in order. The first creates the schema and RLS policies, the second seeds Singapore roasters, origins and a starter set of coffees.

4. In Supabase Auth, enable the Google provider and add `http://localhost:3000/auth/callback` as a redirect URL.

5. Start the dev server:

   ```bash
   npm run dev
   ```

## Project layout

```
app/                 routes, server actions and API handlers
  journal/           the tasting journal and the log a cup form
  coffees/           bean database and coffee profiles with tabs
  wheel/             standalone flavour wheel explorer
  brew/              brew ratio calculator
  api/               coffee search and the Claude vocabulary endpoint
components/          UI, grouped by feature (flavor, journal, coffees, ...)
lib/                 types, constants, formatters, the SCA wheel data, Claude
supabase/migrations/ schema and seed data
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run typecheck` — TypeScript with no emit
- `npm run lint` — Next.js lint

## Pricing

Free covers up to 30 tasting notes, the flavour wheel and the public database. Pro (S$4 a month) lifts the cap and adds the AI vocabulary help, brew ratio calculator, side by side comparison, export and flavour trend analysis.
