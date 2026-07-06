import Link from 'next/link';
import { requireUser } from '@/lib/session';
import { TastingCard } from '@/components/journal/TastingCard';
import { FREE_TASTING_LIMIT } from '@/lib/constants';
import type { TastingNote } from '@/lib/types';

export const dynamic = 'force-dynamic';

// The journal: every tasting the signed in person has logged, newest first,
// with a small summary strip up top.
export default async function JournalPage() {
  const { supabase, user } = await requireUser();

  const { data } = await supabase
    .from('tasting_notes')
    .select('*, coffee:coffees(*)')
    .eq('user_id', user.id)
    .order('tasted_at', { ascending: false });

  const notes = (data ?? []) as TastingNote[];
  const rated = notes.filter((n) => n.overall_rating);
  const avg =
    rated.length > 0
      ? (rated.reduce((sum, n) => sum + (n.overall_rating ?? 0), 0) / rated.length).toFixed(1)
      : '—';

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-cream">Your journal</h1>
          <p className="mt-1 text-sm text-muted">
            {notes.length} of {FREE_TASTING_LIMIT} free notes · average score {avg}
          </p>
        </div>
        <Link href="/journal/new" className="btn-primary">
          Log a cup
        </Link>
      </div>

      {notes.length === 0 ? (
        <div className="card mt-8 p-10 text-center">
          <p className="text-4xl">☕</p>
          <p className="mt-3 font-display text-lg font-bold text-cream">No tastings yet</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
            Log your first cup and start building a record of what you actually like. Every note
            sharpens the next choice.
          </p>
          <Link href="/journal/new" className="btn-primary mt-5">
            Log your first tasting
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-4">
          {notes.map((note) => (
            <TastingCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
