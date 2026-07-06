'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

// URL driven search box for the coffee browse page. Pushes the query into the
// path so results stay shareable and server rendered.
export function CoffeeSearchBar({ initial }: { initial: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    router.push(q.trim() ? `/coffees?q=${encodeURIComponent(q.trim())}` : '/coffees');
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search beans by name, roaster, origin or varietal…"
        className="text-input"
      />
      <button type="submit" className="btn-primary shrink-0">
        Search
      </button>
    </form>
  );
}
