import Link from 'next/link';
import { requireUser } from '@/lib/session';
import { TastingForm } from '@/components/journal/TastingForm';
import { FREE_TASTING_LIMIT } from '@/lib/constants';

// The log a tasting page. Server component just gates auth and surfaces the
// free tier count, the form itself is a client island.
export default async function NewTastingPage() {
  const { supabase, user } = await requireUser();

  const { count } = await supabase
    .from('tasting_notes')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id);

  const used = count ?? 0;
  const atLimit = used >= FREE_TASTING_LIMIT;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <Link href="/journal" className="text-sm text-muted hover:text-cream">
          ← Back to journal
        </Link>
        <h1 className="mt-2 font-display text-2xl font-bold text-cream">Log a tasting</h1>
        <p className="mt-1 text-sm text-muted">
          {used} of {FREE_TASTING_LIMIT} free notes used.
        </p>
      </div>

      {atLimit ? (
        <div className="card p-6 text-center">
          <p className="font-display text-lg font-bold text-cream">
            You have reached the free tier limit
          </p>
          <p className="mt-2 text-sm text-muted">
            CoffeeLog Pro lifts the cap to unlimited notes, adds side by side comparison and flavour
            trend analysis for S$4 a month. Your existing notes stay right where they are.
          </p>
        </div>
      ) : (
        <TastingForm />
      )}
    </div>
  );
}
