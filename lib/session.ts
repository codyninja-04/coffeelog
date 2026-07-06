import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

// Loads the signed in user, or bounces to the login page. Used at the top of
// every authenticated server component and action.
export async function requireUser() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');
  return { supabase, user };
}
