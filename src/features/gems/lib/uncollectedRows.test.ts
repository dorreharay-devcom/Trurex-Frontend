import { describe, expect, it } from 'vitest';
import { uncollectedRows } from '~/features/gems/lib/uncollectedRows';
import type { Recommendation } from '~/shared/types/recommendation';

const rex = (id: string) => ({ id }) as Recommendation;

describe('uncollectedRows', () => {
  it('rounds the first and last rows of a complete list', () => {
    expect(
      uncollectedRows([rex('a'), rex('b'), rex('c')], false).map((row) => row.position),
    ).toEqual([
      { first: true, last: false },
      { first: false, last: false },
      { first: false, last: true },
    ]);
  });

  it('leaves the last row open when a Show more row follows it', () => {
    expect(uncollectedRows([rex('a'), rex('b')], true).map((row) => row.position)).toEqual([
      { first: true, last: false },
      { first: false, last: false },
    ]);
  });

  it('marks a single row as both first and last', () => {
    expect(uncollectedRows([rex('a')], false)).toEqual([
      { item: rex('a'), position: { first: true, last: true } },
    ]);
  });

  it('is empty for no items', () => {
    expect(uncollectedRows([], true)).toEqual([]);
  });
});
