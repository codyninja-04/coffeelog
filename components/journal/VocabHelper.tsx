'use client';

import { useState } from 'react';
import type { VocabularyHelp } from '@/lib/types';
import { humanize } from '@/lib/format';

interface Context {
  origin: string;
  processing: string;
  roastLevel: string;
  roasterNotes: string[];
}

// Calls the Claude vocabulary helper with the user's free text and the coffee
// context. Suggested tags can be added to the selection with one tap, and the
// explanation is handed back up so it saves alongside the note.
export function VocabHelper({
  description,
  context,
  onAddTags,
  onExplanation,
}: {
  description: string;
  context: Context;
  onAddTags: (tags: string[]) => void;
  onExplanation: (text: string) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VocabularyHelp | null>(null);

  async function getHelp() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/flavor-vocab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, context }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Something went wrong');
      setResult(data as VocabularyHelp);
      onExplanation(
        `${data.vocabulary_explanation}${data.brew_tip ? `\n\nBrew tip: ${data.brew_tip}` : ''}`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Vocabulary help failed');
    } finally {
      setLoading(false);
    }
  }

  const canAsk = description.trim().length >= 3;

  return (
    <div>
      <button
        type="button"
        onClick={getHelp}
        disabled={loading || !canAsk}
        className="btn-ghost w-full"
        title={canAsk ? '' : 'Write a few words above first'}
      >
        {loading ? 'Asking Claude…' : '✨ Get vocabulary help'}
      </button>

      {error ? (
        <p className="mt-3 rounded-xl border border-low/40 bg-low/10 p-3 text-sm text-low">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="mt-3 space-y-3 rounded-xl border border-primary/40 bg-primary/5 p-4">
          <p className="text-sm leading-relaxed text-cream">{result.vocabulary_explanation}</p>

          {result.suggested_tags.length ? (
            <div>
              <p className="stat-label mb-1.5">Suggested descriptors</p>
              <div className="flex flex-wrap gap-1.5">
                {result.suggested_tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onAddTags([tag])}
                    className="chip"
                  >
                    + {humanize(tag)}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onAddTags(result.suggested_tags)}
                  className="chip chip-active"
                >
                  Add all
                </button>
              </div>
            </div>
          ) : null}

          {result.brew_tip ? (
            <p className="rounded-lg border border-border bg-surface p-3 text-sm text-muted">
              <span className="font-semibold text-accent">Brew tip: </span>
              {result.brew_tip}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
