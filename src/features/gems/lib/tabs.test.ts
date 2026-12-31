import { describe, expect, it } from 'vitest';
import { gemsTabCounts, gemsTabOptions } from '~/features/gems/lib/tabs';

describe('gemsTabCounts', () => {
  it('counts every tab once its data has loaded', () => {
    expect(
      gemsTabCounts({
        collections: { loading: false, total: 7 },
        wishList: { loading: false, items: ['a', 'b'] },
        uncollected: { loading: false, items: [] },
      }),
    ).toEqual({ collections: 7, wishlist: 2, saved: 0 });
  });

  it('leaves a tab without a count while it loads', () => {
    expect(
      gemsTabCounts({
        collections: { loading: true, total: 0 },
        wishList: { loading: true, items: [] },
        uncollected: { loading: false, items: ['a'] },
      }),
    ).toEqual({ collections: null, wishlist: null, saved: 1 });
  });
});

describe('gemsTabOptions', () => {
  it('adds each known count to the tab title', () => {
    expect(gemsTabOptions({ collections: 3, wishlist: null, saved: 0 })).toEqual([
      { id: 'collections', label: 'Collections · 3' },
      { id: 'wishlist', label: 'Wishlist' },
      { id: 'saved', label: 'Saved · 0' },
    ]);
  });
});
