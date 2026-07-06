import Link from 'next/link';
import { FlavorChips } from '@/components/flavor/FlavorChips';
import { ROAST_LEVEL_LABELS, PROCESSING_LABELS } from '@/lib/constants';
import { originGradient } from '@/lib/gradient';
import { priceLabel } from '@/lib/format';
import type { Coffee } from '@/lib/types';

// Grid card for the coffee database. A gradient hero stands in for a bag photo
// so the shelf always looks intentional.
export function CoffeeCard({ coffee }: { coffee: Coffee }) {
  return (
    <Link
      href={`/coffees/${coffee.id}`}
      className="card group overflow-hidden transition hover:border-primary"
    >
      <div
        className="flex h-24 items-end p-4"
        style={{ background: originGradient(coffee.origin_country) }}
      >
        <span className="rounded-full bg-background/60 px-2.5 py-1 text-xs font-medium text-cream backdrop-blur">
          {coffee.origin_country ?? 'Unknown origin'}
        </span>
      </div>
      <div className="p-4">
        <p className="font-display text-lg font-bold leading-tight text-cream group-hover:text-accent">
          {coffee.name}
        </p>
        <p className="text-sm text-muted">{coffee.roaster_name ?? 'Unknown roaster'}</p>

        <div className="mt-2 flex flex-wrap gap-1.5 text-xs text-muted">
          {coffee.varietal ? <span className="badge border-border">{coffee.varietal}</span> : null}
          {coffee.processing ? (
            <span className="badge border-border">{PROCESSING_LABELS[coffee.processing]}</span>
          ) : null}
          {coffee.roast_level ? (
            <span className="badge border-border">{ROAST_LEVEL_LABELS[coffee.roast_level]}</span>
          ) : null}
        </div>

        {coffee.roaster_flavor_notes.length ? (
          <div className="mt-3">
            <FlavorChips tags={coffee.roaster_flavor_notes.slice(0, 4)} size="xs" />
          </div>
        ) : null}

        {priceLabel(coffee.price_per_100g) ? (
          <p className="mt-3 text-sm font-semibold text-accent">
            {priceLabel(coffee.price_per_100g)}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
