import Link from 'next/link';
import { SignOutButton } from './SignOutButton';

// Top bar. The brand always links home. When signed in we surface a sign out,
// the primary navigation lives in the bottom bar on small screens.
export function Header({ authed }: { authed: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href={authed ? '/journal' : '/'} className="flex items-center gap-2">
          <span className="text-xl">☕</span>
          <span className="font-display text-lg font-bold tracking-tight text-cream">
            CoffeeLog
          </span>
        </Link>

        {authed ? (
          <nav className="flex items-center gap-1 text-sm">
            <Link href="/coffees" className="hidden rounded-lg px-3 py-2 text-muted hover:text-cream sm:block">
              Beans
            </Link>
            <Link href="/wheel" className="hidden rounded-lg px-3 py-2 text-muted hover:text-cream sm:block">
              Flavour Wheel
            </Link>
            <Link href="/brew" className="hidden rounded-lg px-3 py-2 text-muted hover:text-cream sm:block">
              Brew
            </Link>
            <Link href="/settings" className="hidden rounded-lg px-3 py-2 text-muted hover:text-cream sm:block">
              Preferences
            </Link>
            <SignOutButton />
          </nav>
        ) : (
          <Link href="/login" className="btn-primary px-4 py-2 text-sm">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
