import Link from 'next/link';
import { FlavorChips } from '@/components/flavor/FlavorChips';
import { DeleteTastingButton } from './DeleteTastingButton';
import { BREW_METHOD_LABELS } from '@/lib/constants';
import { brewRatio, formatRelative, formatSeconds } from '@/lib/format';
import type { TastingNote } from '@/lib/types';

// A single journal entry. Compact enough to scan a stack of them, with the
// coffee, the brew, the score and the flavour tags all visible at a glance.
export function TastingCard({ note }: { note: TastingNote }) {
  const coffee = note.coffee;
  const ratio = brewRatio(note.dose_g, note.yield_g);
  const brewBits = [
    note.brew_method ? BREW_METHOD_LABELS[note.brew_method] : null,
    ratio,
    note.brew_time_seconds ? formatSeconds(note.brew_time_seconds) : null,
    note.water_temp_c ? `${note.water_temp_c}°C` : null,
  ].filter(Boolean);

  return (
    <article className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {coffee ? (
            <Link
              href={`/coffees/${coffee.id}`}
              className="font-display text-lg font-bold text-cream hover:text-accent"
            >
              {coffee.name}
            </Link>
          ) : (
            <span className="font-display text-lg font-bold text-cream">Unknown coffee</span>
          )}
          <p className="text-sm text-muted">
            {[coffee?.roaster_name, coffee?.origin_country].filter(Boolean).join(' · ')}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-accent">
            {note.overall_rating
              ? '★'.repeat(note.overall_rating) + '☆'.repeat(5 - note.overall_rating)
              : '—'}
          </div>
          <p className="mt-0.5 text-xs text-muted">{formatRelative(note.tasted_at)}</p>
        </div>
      </div>

      {brewBits.length ? (
        <p className="mt-3 text-sm text-muted">{brewBits.join('  ·  ')}</p>
      ) : null}

      {note.flavor_tags.length ? (
        <div className="mt-3">
          <FlavorChips tags={note.flavor_tags} size="xs" />
        </div>
      ) : null}

      {note.free_notes ? (
        <p className="mt-3 border-l-2 border-border pl-3 text-sm italic leading-relaxed text-cream/90">
          {note.free_notes}
        </p>
      ) : null}

      <div className="mt-4 flex items-center justify-between">
        {note.would_buy_again === true ? (
          <span className="badge border-high/40 bg-high/10 text-high">Would buy again</span>
        ) : note.would_buy_again === false ? (
          <span className="badge border-low/40 bg-low/10 text-low">Would not rebuy</span>
        ) : (
          <span />
        )}
        <DeleteTastingButton id={note.id} />
      </div>
    </article>
  );
}
