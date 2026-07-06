'use client';

import { createBrowserClient } from '@supabase/ssr';

// Browser side Supabase client, used for Google OAuth sign in and the client
// components that read a signed in person's own rows. RLS keeps everyone
// scoped to their own tasting journal.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
