const THOUSAND = 1_000;
const MILLION = 1_000_000;
const FULL_DIGITS_BELOW = 10_000;

function compact(count: number, size: number, suffix: string): string {
  const step = count < size * 100 ? size / 10 : size;
  return `${(Math.floor(count / step) * step) / size}${suffix}`;
}

export function formatCompactCount(count: number): string {
  if (count >= MILLION) return compact(count, MILLION, 'M');
  if (count >= FULL_DIGITS_BELOW) return compact(count, THOUSAND, 'K');
  return count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
