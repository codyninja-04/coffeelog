import { requireUser } from '@/lib/session';
import { BrewCalculator } from '@/components/brew/BrewCalculator';

// Brew ratio calculator. Handy at the counter for dialling in a pour over or a
// batch without doing the arithmetic by hand.
export default async function BrewPage() {
  await requireUser();

  return (
    <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-cream">Brew ratio calculator</h1>
      <p className="mt-1 text-sm text-muted">
        Pick a method and how much coffee you want in the cup, and CoffeeLog works back to the dose.
      </p>
      <div className="mt-6">
        <BrewCalculator />
      </div>
    </div>
  );
}
