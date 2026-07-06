import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { helpFlavorVocabulary, type CoffeeContext } from '@/lib/claude/flavor-vocab';

// Wraps the Claude vocabulary helper. Gated behind auth so it is not an open
// relay to the model. Expects a free text description and the coffee's context.
export async function POST(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });

  let body: { description?: string; context?: Partial<CoffeeContext> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const description = (body.description ?? '').trim();
  if (description.length < 3) {
    return NextResponse.json(
      { error: 'Describe the cup in a few words first' },
      { status: 400 }
    );
  }

  const context: CoffeeContext = {
    origin: body.context?.origin || 'unknown origin',
    processing: body.context?.processing || 'unknown process',
    roastLevel: body.context?.roastLevel || 'unknown roast',
    roasterNotes: body.context?.roasterNotes ?? [],
  };

  try {
    const help = await helpFlavorVocabulary(description, context);
    return NextResponse.json(help);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Vocabulary help failed';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
