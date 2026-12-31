export function soleItem<T>(items: readonly T[]): T | undefined {
  const [only] = items;
  return items.length === 1 ? only : undefined;
}
