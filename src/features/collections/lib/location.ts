export function locationWithoutPlaceName(
  location: string | null | undefined,
  placeName: string,
): string | null {
  const trimmed = location?.trim();
  if (!trimmed) return null;
  const prefix = `${placeName.trim()}, `.toLowerCase();
  return trimmed.toLowerCase().startsWith(prefix) ? trimmed.slice(prefix.length) : trimmed;
}
