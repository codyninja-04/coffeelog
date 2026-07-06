// Deterministic gradient for a coffee that has no bag photo, seeded from a
// string (usually the origin country) so the same origin always looks the same.
export function originGradient(seed: string | null | undefined): string {
  const s = seed || 'coffee';
  let hash = 0;
  for (let i = 0; i < s.length; i += 1) {
    hash = (hash * 31 + s.charCodeAt(i)) % 360;
  }
  const h1 = hash;
  const h2 = (hash + 40) % 360;
  return `linear-gradient(135deg, hsl(${h1} 45% 24%), hsl(${h2} 50% 14%))`;
}
