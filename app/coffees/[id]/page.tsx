import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/session';
import { ProfileTabs } from '@/components/coffees/ProfileTabs';
import { TastingCard } from '@/components/journal/TastingCard';
import { FlavorChips } from '@/components/flavor/FlavorChips';
import { PalateRadar } from '@/components/charts/PalateRadar';
import { CompareView, type CompareItem } from '@/components/coffees/CompareView';
import { ROAST_LEVEL_LABELS, PROCESSING_LABELS } from '@/lib/constants';
import { averageOverall, averagePalate, topFlavorTags } from '@/lib/stats';
import { originGradient } from '@/lib/gradient';
import { formatDate, priceLabel } from '@/lib/format';
import type { Coffee, TastingNote } from '@/lib/types';

export const dynamic = 'force-dynamic';

// Coffee profile with Details, My Tastings and Compare tabs. All data is server
// fetched, the tabs are just URL state.
export default async function CoffeeProfile({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { tab?: string };
}) {
  const { supabase, user } = await requireUser();
  const tab = searchParams.tab ?? 'details';

  const { data: coffeeData } = await supabase
    .from('coffees')
    .select('*, roaster:roasters(*)')
    .eq('id', params.id)
    .single();

  if (!coffeeData) notFound();
  const coffee = coffeeData as Coffee;

  const { data: myNotesData } = await supabase
    .from('tasting_notes')
    .select('*, coffee:coffees(*)')
    .eq('user_id', user.id)
    .eq('coffee_id', coffee.id)
    .order('tasted_at', { ascending: false });

  const myNotes = (myNotesData ?? []) as TastingNote[];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link href="/coffees" className="text-sm text-muted hover:text-cream">
        ← All beans
      </Link>

      {/* Hero. Coffees have no bag photo of their own, so a deterministic
          gradient keyed off the origin stands in for one. */}
      <div
        className="mt-3 flex h-40 items-end rounded-2xl p-6"
        style={{ background: originGradient(coffee.origin_country) }}
      >
        <div>
          <p className="text-sm text-cream/80">{coffee.roaster_name ?? coffee.roaster?.name}</p>
          <h1 className="font-display text-3xl font-bold text-cream">{coffee.name}</h1>
        </div>
      </div>

      <ProfileTabs id={coffee.id} active={tab} />

      {tab === 'details' ? <DetailsTab coffee={coffee} /> : null}
      {tab === 'tastings' ? <TastingsTab coffee={coffee} notes={myNotes} /> : null}
      {tab === 'compare' ? (
        <CompareTab supabase={supabase} userId={user.id} coffee={coffee} myNotes={myNotes} />
      ) : null}
    </div>
  );
}

function DetailsTab({ coffee }: { coffee: Coffee }) {
  const rows: [string, string | null][] = [
    ['Origin', [coffee.origin_country, coffee.origin_region].filter(Boolean).join(', ') || null],
    ['Varietal', coffee.varietal],
    ['Processing', coffee.processing ? PROCESSING_LABELS[coffee.processing] : null],
    ['Elevation', coffee.elevation_m ? `${coffee.elevation_m} m` : null],
    ['Roast level', coffee.roast_level ? ROAST_LEVEL_LABELS[coffee.roast_level] : null],
    ['Roast date', coffee.roast_date ? formatDate(coffee.roast_date) : null],
    ['Harvest', coffee.harvest_year ? String(coffee.harvest_year) : null],
    ['Bag size', coffee.bag_size_g ? `${coffee.bag_size_g} g` : null],
    ['Price', priceLabel(coffee.price_per_100g)],
  ];

  return (
    <div className="py-6">
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {rows
          .filter(([, v]) => v)
          .map(([label, value]) => (
            <div key={label} className="flex justify-between border-b border-border/60 pb-2">
              <dt className="stat-label">{label}</dt>
              <dd className="text-sm font-medium text-cream">{value}</dd>
            </div>
          ))}
      </dl>

      {coffee.roaster_flavor_notes.length ? (
        <div className="mt-6">
          <p className="stat-label mb-2">Roaster&rsquo;s stated notes</p>
          <FlavorChips tags={coffee.roaster_flavor_notes} />
        </div>
      ) : null}

      {coffee.roaster?.speciality ? (
        <p className="mt-6 rounded-xl border border-border bg-surface p-4 text-sm text-muted">
          <span className="font-semibold text-cream">{coffee.roaster.name}. </span>
          {coffee.roaster.speciality}
        </p>
      ) : null}

      <Link href="/journal/new" className="btn-primary mt-6">
        Log a tasting
      </Link>
    </div>
  );
}

function TastingsTab({ coffee, notes }: { coffee: Coffee; notes: TastingNote[] }) {
  if (notes.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-sm text-muted">You have not tasted {coffee.name} yet.</p>
        <Link href="/journal/new" className="btn-primary mt-4">
          Log your first cup
        </Link>
      </div>
    );
  }

  const avg = averagePalate(notes);
  const overall = averageOverall(notes);
  const tags = topFlavorTags(notes);

  return (
    <div className="py-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="surface-card p-4">
          <p className="stat-label mb-2">Your average palate</p>
          <PalateRadar scores={avg} />
        </div>
        <div className="surface-card flex flex-col justify-center p-4">
          <p className="stat-label">Average overall</p>
          <p className="font-display text-4xl font-bold text-accent">
            {overall != null ? overall : '—'}
            <span className="text-lg text-muted"> / 5</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            across {notes.length} tasting{notes.length > 1 ? 's' : ''}
          </p>
          {tags.length ? (
            <div className="mt-4">
              <p className="stat-label mb-2">Your most noted flavours</p>
              <FlavorChips tags={tags} size="xs" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {notes.map((note) => (
          <TastingCard key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
}

async function CompareTab({
  supabase,
  userId,
  coffee,
  myNotes,
}: {
  supabase: Awaited<ReturnType<typeof requireUser>>['supabase'];
  userId: string;
  coffee: Coffee;
  myNotes: TastingNote[];
}) {
  // Pull every tasting the user has logged, grouped by coffee, to build compare
  // candidates with their averaged palate.
  const { data } = await supabase
    .from('tasting_notes')
    .select('*, coffee:coffees(id, name, roaster_name)')
    .eq('user_id', userId);

  const all = (data ?? []) as TastingNote[];
  const byCoffee = new Map<string, TastingNote[]>();
  for (const n of all) {
    if (!n.coffee_id) continue;
    const list = byCoffee.get(n.coffee_id) ?? [];
    list.push(n);
    byCoffee.set(n.coffee_id, list);
  }

  const others: CompareItem[] = [...byCoffee.entries()]
    .filter(([id]) => id !== coffee.id)
    .map(([id, list]) => ({
      id,
      name: list[0].coffee?.name ?? 'Coffee',
      roaster: list[0].coffee?.roaster_name ?? null,
      overall: averageOverall(list),
      scores: averagePalate(list),
    }));

  if (myNotes.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted">
        Log a tasting for {coffee.name} first, then compare it against your other coffees.
      </p>
    );
  }

  const base: CompareItem = {
    id: coffee.id,
    name: coffee.name,
    roaster: coffee.roaster_name ?? coffee.roaster?.name ?? null,
    overall: averageOverall(myNotes),
    scores: averagePalate(myNotes),
  };

  return <CompareView base={base} others={others} />;
}
