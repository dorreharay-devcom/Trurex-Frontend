import type { WishListItemRow } from '~/features/wish-list/api/types';
import { createHandoff } from '~/shared/lib/navigation/handoff';

export type WishListItemDetailHandoff = {
  item: WishListItemRow;
  isOwner: boolean;
};

export const wishListItemDetailHandoff = createHandoff<WishListItemDetailHandoff>();
