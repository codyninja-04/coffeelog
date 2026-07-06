import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Exchanges the OAuth code for a session, then drops the user on their journal,
// the heart of the app. Honours a `next` param so protected pages can send the
// user back where they were headed.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/journal';

  if (code) {
    const supabase = createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(`${origin}${next}`);
}
