'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

// Google OAuth sign in. The callback route exchanges the code and lands the
// user on their journal.
export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signInWithGoogle() {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/journal`,
      },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight text-cream">
        Sign in to CoffeeLog
      </h1>
      <p className="mt-2 text-sm text-muted">
        Your tasting journal, brews and preferences live with your account and stay private to you.
      </p>

      <div className="card mt-8 p-6">
        <button
          onClick={signInWithGoogle}
          disabled={loading}
          className="btn-ghost w-full"
        >
          <span className="text-base">🇬</span>
          {loading ? 'Redirecting…' : 'Continue with Google'}
        </button>

        {error ? (
          <p className="mt-4 rounded-xl border border-low/40 bg-low/10 p-3 text-sm text-low">
            {error}
          </p>
        ) : null}

        <p className="mt-4 text-xs text-muted/70">
          We only read your name and email to set up your account. Nothing is posted anywhere.
        </p>
      </div>

      <p className="mt-6 text-center text-xs text-muted/70">
        New here? Signing in creates your journal automatically.
      </p>
    </div>
  );
}
