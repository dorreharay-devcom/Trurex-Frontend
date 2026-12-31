import { chunk } from '~/shared/lib/data/chunk';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function encodeTriplet([a, b, c]: number[]): string {
  const triplet = (a << 16) | ((b ?? 0) << 8) | (c ?? 0);
  return [
    ALPHABET[(triplet >> 18) & 63],
    ALPHABET[(triplet >> 12) & 63],
    b === undefined ? '=' : ALPHABET[(triplet >> 6) & 63],
    c === undefined ? '=' : ALPHABET[triplet & 63],
  ].join('');
}

export function encodeBase64(value: string): string {
  if (typeof globalThis.btoa === 'function') {
    return globalThis.btoa(value);
  }
  const bytes = Array.from(value, (char) => char.charCodeAt(0) & 0xff);
  return chunk(bytes, 3).map(encodeTriplet).join('');
}
