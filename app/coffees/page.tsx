import { requireUser } from '@/lib/session';
import { CoffeeCard } from '@/components/coffees/CoffeeCard';
import { CoffeeSearchBar } from '@/components/coffees/CoffeeSearchBar';
import type { Coffee } from '@/lib/types';

export const dynamic = 'force-dynamic';

// Browse the shared coffee database. Search is optional, an empty query lists
// the newest beans.
export default async function CoffeesPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const { supabase } = await requireUser();
  const q = (searchParams.q ?? '').trim();

  let query = supabase
    .from('coffees')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(60);

  if (q) {
    const like = `%${q}%`;
    query = query.or(
      `name.ilike.${like},roaster_name.ilike.${like},origin_country.ilike.${like},varietal.ilike.${like}`
    );
  }

  const { data } = await query;
  const coffees = (data ?? []) as Coffee[];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-cream">Coffee database</h1>
      <p className="mt-1 text-sm text-muted">
        Beans from Singapore roasters and beyond. Missing one? Add it while logging a tasting.
      </p>

      <div className="mt-5">
        <CoffeeSearchBar initial={q} />
      </div>

      {coffees.length === 0 ? (
        <p className="mt-10 text-center text-sm text-muted">
          No beans matched &ldquo;{q}&rdquo;. Try a broader search.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coffees.map((coffee) => (
            <CoffeeCard key={coffee.id} coffee={coffee} />
          ))}
        </div>
      )}
    </div>
  );
}
