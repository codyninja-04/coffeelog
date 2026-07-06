import { requireUser } from '@/lib/session';
import { PreferencesForm } from '@/components/settings/PreferencesForm';
import { FREE_TASTING_LIMIT } from '@/lib/constants';
import type { UserPreferences } from '@/lib/types';

export const dynamic = 'force-dynamic';

// Preferences plus a light account summary. Preferences feed the vocabulary
// helper and, later, recommendations.
export default async function SettingsPage() {
  const { supabase, user } = await requireUser();

  const [{ data: prefs }, { count }] = await Promise.all([
    supabase.from('user_preferences').select('*').eq('user_id', user.id).maybeSingle(),
    supabase
      .from('tasting_notes')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id),
  ]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-cream">Preferences</h1>
      <p className="mt-1 text-sm text-muted">
        Signed in as {user.email}. {count ?? 0} of {FREE_TASTING_LIMIT} free tasting notes used.
      </p>

      <div className="mt-8">
        <PreferencesForm initial={(prefs as UserPreferences) ?? null} />
      </div>

      <div className="mt-12 rounded-2xl border border-primary/40 bg-primary/5 p-6">
        <p className="font-display text-lg font-bold text-cream">CoffeeLog Pro</p>
        <p className="mt-1 text-sm text-muted">
          Unlimited notes, AI vocabulary help, the brew ratio calculator, side by side comparison and
          flavour trend analysis. S$4 a month.
        </p>
        <button className="btn-ghost mt-4" disabled>
          Coming soon
        </button>
      </div>
    </div>
  );
}
