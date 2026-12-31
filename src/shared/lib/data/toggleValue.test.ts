import { describe, expect, it } from 'vitest';
import { toggleValue } from '~/shared/lib/data/toggleValue';

describe('toggleValue', () => {
  it('adds a value that is missing', () => {
    expect(toggleValue(['a'], 'b')).toEqual(['a', 'b']);
  });

  it('removes a value that is present', () => {
    expect(toggleValue(['a', 'b', 'c'], 'b')).toEqual(['a', 'c']);
  });

  it('leaves the original list untouched', () => {
    const values = ['a'];
    toggleValue(values, 'b');
    expect(values).toEqual(['a']);
  });
});
