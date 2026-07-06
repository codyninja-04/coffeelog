import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Live search for the tasting form's coffee picker. Uses trigram matching on
// the name plus a broad ilike across origin and roaster so partial queries feel
// forgiving. Public read, so no auth gate needed.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') ?? '').trim();

  const supabase = createClient();
  let query = supabase
    .from('coffees')
    .select('id, name, roaster_name, origin_country, origin_region, varietal, processing, roast_level, roaster_flavor_notes')
    .order('name')
    .limit(12);

  if (q.length > 0) {
    const like = `%${q}%`;
    query = query.or(
      `name.ilike.${like},roaster_name.ilike.${like},origin_country.ilike.${like},varietal.ilike.${like}`
    );
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ coffees: data ?? [] });
}
