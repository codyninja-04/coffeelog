import { createClient } from '@supabase/supabase-js';

// Service role client that bypasses RLS. Only used on the server for writes to
// the shared coffee and roaster tables when a user contributes a new entry.
// Never import this into a client component.
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}
