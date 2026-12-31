import { describe, expect, it } from 'vitest';
import { groupBy, uniqueBy } from '~/shared/lib/data/grouping';

describe('groupBy', () => {
  it('groups items by key in first-seen order and keeps their order', () => {
    const groups = groupBy(['apple', 'bean', 'avocado', 'beet', 'cherry'], (word) => word[0]);
    expect([...groups]).toEqual([
      ['a', ['apple', 'avocado']],
      ['b', ['bean', 'beet']],
      ['c', ['cherry']],
    ]);
  });

  it('returns no groups for no items', () => {
    expect(groupBy([], String).size).toBe(0);
  });
});

describe('uniqueBy', () => {
  it('keeps the first item for each key, in order', () => {
    const items = [
      { id: 1, name: 'first' },
      { id: 2, name: 'second' },
      { id: 1, name: 'duplicate' },
    ];
    expect(uniqueBy(items, (item) => item.id)).toEqual([
      { id: 1, name: 'first' },
      { id: 2, name: 'second' },
    ]);
  });
});
