import { describe, expect, it } from 'vitest';
import { collectionFallbackGradient } from './fallbackGradient';

describe('collectionFallbackGradient', () => {
  it('returns the same gradient for the same collection', () => {
    expect(collectionFallbackGradient('a1b2c3')).toEqual(collectionFallbackGradient('a1b2c3'));
  });

  it('spreads different collections across gradients', () => {
    const ids = ['a', 'b', 'c', 'd', 'e', 'f'];
    const distinct = new Set(ids.map((id) => collectionFallbackGradient(id).join()));
    expect(distinct.size).toBeGreaterThan(1);
  });
});
