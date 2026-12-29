import { describe, expect, it } from 'vitest';
import { chunk } from '~/shared/lib/data/chunk';

describe('chunk', () => {
  it('splits items into rows of the given size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('is empty for no items', () => {
    expect(chunk([], 4)).toEqual([]);
  });

  it('treats a size below one as one', () => {
    expect(chunk(['a', 'b'], 0)).toEqual([['a'], ['b']]);
  });
});
