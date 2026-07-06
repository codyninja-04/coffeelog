'use client';

// The big overall rating. Tap a star to set, tap the same star again to clear.
export function StarRating({
  value,
  onChange,
  size = 'lg',
}: {
  value: number;
  onChange: (v: number) => void;
  size?: 'lg' | 'sm';
}) {
  const cls = size === 'lg' ? 'text-4xl' : 'text-xl';
  return (
    <div className={`flex gap-1 ${cls}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(value === star ? 0 : star)}
          className="leading-none transition hover:scale-110"
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
        >
          <span className={star <= value ? 'text-accent' : 'text-border'}>★</span>
        </button>
      ))}
    </div>
  );
}
