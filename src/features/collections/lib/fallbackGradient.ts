const FALLBACK_GRADIENTS = [
  ['#F59B0A', '#B7C7CF'],
  ['#5A7280', '#B7C7CF'],
  ['#9E8F7B', '#E4DBCD'],
  ['#CCAB66', '#3D3529'],
  ['#8FA3AC', '#1A2830'],
  ['#249E8B', '#B7C7CF'],
] as const;

export type FallbackGradient = (typeof FALLBACK_GRADIENTS)[number];

export function collectionFallbackGradient(collectionId: string): FallbackGradient {
  const hash = Array.from(collectionId).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return FALLBACK_GRADIENTS[hash % FALLBACK_GRADIENTS.length]!;
}
