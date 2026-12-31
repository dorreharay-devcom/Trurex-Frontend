import { wishListItemDetailHandoff } from '~/features/wish-list/lib/wishListItemDetailHandoff';
import { useHandoff } from '~/shared/hooks/useHandoff';

export function useWishListItemPage() {
  const detail = useHandoff(wishListItemDetailHandoff);
  return { item: detail?.item ?? null, isOwner: detail?.isOwner ?? false };
}

export type WishListItemPageState = ReturnType<typeof useWishListItemPage>;
