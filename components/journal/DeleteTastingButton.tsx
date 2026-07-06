'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteTastingNote } from '@/app/actions';

// Two tap delete so a stray click never wipes a note. Uses a transition so the
// list refresh feels immediate.
export function DeleteTastingButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function remove() {
    startTransition(async () => {
      await deleteTastingNote(id);
      router.refresh();
    });
  }

  if (!confirming) {
    return (
      <button
        onClick={() => setConfirming(true)}
        className="text-xs text-muted transition hover:text-low"
      >
        Delete
      </button>
    );
  }

  return (
    <span className="flex items-center gap-2 text-xs">
      <button onClick={remove} disabled={pending} className="font-semibold text-low">
        {pending ? 'Removing…' : 'Confirm'}
      </button>
      <button onClick={() => setConfirming(false)} className="text-muted">
        Cancel
      </button>
    </span>
  );
}
