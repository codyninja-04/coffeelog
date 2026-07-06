'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Thumb friendly bottom navigation for the PWA on mobile. Hidden on wider
// screens where the header nav takes over.
const ITEMS = [
  { href: '/journal', label: 'Journal', icon: '📓' },
  { href: '/coffees', label: 'Beans', icon: '🫘' },
  { href: '/journal/new', label: 'Log', icon: '➕' },
  { href: '/wheel', label: 'Wheel', icon: '🎨' },
  { href: '/settings', label: 'You', icon: '⚙️' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur sm:hidden">
      <div className="mx-auto flex max-w-lg items-stretch justify-between px-2">
        {ITEMS.map((item) => {
          const active =
            item.href === '/journal'
              ? pathname === '/journal'
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition ${
                active ? 'text-accent' : 'text-muted'
              }`}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
