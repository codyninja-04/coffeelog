import Link from 'next/link';

const TABS = [
  { key: 'details', label: 'Details' },
  { key: 'tastings', label: 'My Tastings' },
  { key: 'compare', label: 'Compare' },
] as const;

// Tab strip for the coffee profile. Server rendered as links so each tab is its
// own shareable URL.
export function ProfileTabs({ id, active }: { id: string; active: string }) {
  return (
    <div className="mt-6 flex gap-1 border-b border-border">
      {TABS.map((tab) => {
        const isActive = active === tab.key;
        return (
          <Link
            key={tab.key}
            href={`/coffees/${id}?tab=${tab.key}`}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'border-accent text-accent'
                : 'border-transparent text-muted hover:text-cream'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
