import { describe, expect, it } from 'vitest';
import { soleItem } from '~/shared/lib/data/soleItem';

describe('soleItem', () => {
  it('returns the item of a one-item list', () => {
    expect(soleItem(['a'])).toBe('a');
  });

  it('returns undefined for an empty list', () => {
    expect(soleItem([])).toBeUndefined();
  });

  it('returns undefined when there is more than one item', () => {
    expect(soleItem(['a', 'b'])).toBeUndefined();
  });
});
