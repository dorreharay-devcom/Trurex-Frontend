import type { WishListItemPageState } from '~/pages/wish-list-item/hooks/useWishListItemPage';

export function wishListItemFallbackMessage({ item }: WishListItemPageState): string | null {
  return item == null ? 'Item not found.' : null;
}
