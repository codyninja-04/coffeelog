// Translates a taster's plain language impressions into SCA aligned flavour
// vocabulary. The system prompt carries the wheel structure so suggestions stay
// consistent, whatever the coffee.

import Anthropic from '@anthropic-ai/sdk';
import type { VocabularyHelp } from '@/lib/types';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

export interface CoffeeContext {
  origin: string;
  processing: string;
  roastLevel: string;
  roasterNotes: string[];
}

export async function helpFlavorVocabulary(
  freeTextDescription: string,
  coffeeContext: CoffeeContext
): Promise<VocabularyHelp> {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 500,
    system: `You help specialty coffee enthusiasts develop their tasting vocabulary. You translate their natural language impressions into SCA-aligned flavor descriptors.

You know the SCA Coffee Taster's Flavor Wheel categories:
Fruity (berry, dried fruit, citrus), Sour/Fermented, Green/Vegetative, Floral (black tea, floral), Sweet (brown sugar, vanilla), Nutty/Cocoa, Spices, Roasted

Coffee context helps: a washed Ethiopian tends toward floral/citrus/stone fruit. A Brazilian natural tends toward nutty/chocolate/dried fruit.

Tone: educational and encouraging. You're helping them build vocabulary, not grading them.

Return valid JSON:
{
  "suggested_tags": string[] (3-7 specific flavor tags from the SCA wheel that match their description, lowercase with underscores e.g. "dark_chocolate"),
  "vocabulary_explanation": string (2-3 sentences explaining the flavors in accessible language),
  "brew_tip": string | null (if their description suggests a potential brew adjustment, e.g. "astringent" suggests over-extraction)
}`,
    messages: [
      {
        role: 'user',
        content: `Coffee: ${coffeeContext.origin} ${coffeeContext.processing} (${coffeeContext.roastLevel})
Roaster's stated notes: ${coffeeContext.roasterNotes.join(', ') || '(none listed)'}

My tasting notes: "${freeTextDescription}"

What flavor vocabulary fits this?`,
      },
    ],
  });

  const block = response.content[0];
  const raw = block && block.type === 'text' ? block.text : '';
  return parseVocab(raw);
}

// Claude is asked for raw JSON, but strip a stray code fence just in case so a
// single formatting hiccup never throws on the user.
function parseVocab(raw: string): VocabularyHelp {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/, '')
    .trim();
  try {
    const parsed = JSON.parse(cleaned) as Partial<VocabularyHelp>;
    return {
      suggested_tags: Array.isArray(parsed.suggested_tags) ? parsed.suggested_tags : [],
      vocabulary_explanation: parsed.vocabulary_explanation ?? '',
      brew_tip: parsed.brew_tip ?? null,
    };
  } catch {
    throw new Error('Vocabulary help returned malformed JSON');
  }
}
