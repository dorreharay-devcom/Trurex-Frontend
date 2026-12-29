import { describe, expect, it } from 'vitest';
import { canOfferAddToWishList } from '~/features/wish-list/lib/feedGating';

describe('canOfferAddToWishList', () => {
  it('offers the wish list only for product or brand rexes', () => {
    expect(canOfferAddToWishList('product_or_brand')).toBe(true);
    expect(canOfferAddToWishList('shop_or_store')).toBe(false);
  });

  it('waits for the subcategory before offering it', () => {
    expect(canOfferAddToWishList(null)).toBe(false);
    expect(canOfferAddToWishList(undefined)).toBe(false);
  });
});
