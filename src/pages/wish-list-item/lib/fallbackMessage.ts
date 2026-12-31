import type { WishListItemPageState } from '~/pages/wish-list-item/hooks/useWishListItemPage';

export function wishListItemFallbackMessage({ ready, item }: WishListItemPageState): string | null {
  return ready && item == null ? 'Item not found.' : null;
}
