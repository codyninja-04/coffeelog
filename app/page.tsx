import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { CATEGORY_ORDER, FLAVOR_WHEEL } from '@/lib/flavor-wheel/sca-wheel';
import { humanize } from '@/lib/format';

// Public landing page. Signed in visitors skip straight to their journal.
export default async function Home() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect('/journal');

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="py-16 sm:py-24">
        <p className="stat-label text-accent">The specialty coffee tasting journal</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-cream sm:text-5xl">
          Taste more carefully. Remember every cup.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Log what you drink, map it on the SCA flavour wheel, track your brews and let Claude turn
          <span className="text-cream"> &ldquo;tastes citrusy but I do not know the word&rdquo; </span>
          into proper tasting vocabulary. Built for Singapore&rsquo;s third wave, from Tiong Bahru
          roasters to the CBD.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/login" className="btn-primary">
            Start your journal
          </Link>
          <Link href="/wheel" className="btn-ghost">
            Explore the flavour wheel
          </Link>
        </div>
      </section>

      <section className="grid gap-4 pb-16 sm:grid-cols-3">
        <Feature
          title="Interactive flavour wheel"
          body="Tap through the SCA wheel from broad families down to the exact descriptor. Every note you save builds your palate map."
        />
        <Feature
          title="Brew method tracker"
          body="Espresso, V60, AeroPress and more. Record dose, yield, temperature and time, then see what actually tasted best."
        />
        <Feature
          title="Claude vocabulary help"
          body="Describe a cup in your own words and get SCA aligned language back, plus a brew tip when something reads off."
        />
      </section>

      <section className="pb-24">
        <h2 className="font-display text-2xl font-bold text-cream">The eight flavour families</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORY_ORDER.map((category) => (
            <span
              key={category}
              className="flavor-tag"
              style={{
                backgroundColor: `${FLAVOR_WHEEL[category].color}22`,
                color: FLAVOR_WHEEL[category].color,
              }}
            >
              {humanize(category)}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="card p-6">
      <h3 className="font-display text-lg font-bold text-cream">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}
