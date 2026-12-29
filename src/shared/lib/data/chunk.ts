export function chunk<T>(items: readonly T[], size: number): T[][] {
  const step = Math.max(Math.floor(size), 1);
  return Array.from({ length: Math.ceil(items.length / step) }, (_, row) =>
    items.slice(row * step, row * step + step),
  );
}
