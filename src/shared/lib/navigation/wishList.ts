import type { Href } from 'expo-router';
import type { Tab } from '~/shared/config/mainTabs';
import { wishListPrefillHandoff } from '~/features/wish-list/lib/wishListPrefillHandoff';
import { wishListItemDetailHandoff } from '~/features/wish-list/lib/wishListItemDetailHandoff';
import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';
import type { WishListItemRow } from '~/features/wish-list/api/types';
import {
  toCreateWishListItemRoute,
  toUserWishListRoute,
  toWishListItemRoute,
} from '~/shared/config/routes';

type Router = {
  push: (href: Href) => void;
};

export function openWishListWizard(router: Router, prefill?: WishListWizardPrefill | null): void {
  if (prefill) wishListPrefillHandoff.set(prefill);
  router.push(toCreateWishListItemRoute());
}

export function openUserWishList(router: Router, userId: string, tab: Tab): void {
  router.push(toUserWishListRoute(userId, tab));
}

export function openWishListItem(
  router: Router,
  item: WishListItemRow,
  isOwner: boolean,
  tab: Tab,
): void {
  wishListItemDetailHandoff.set({ item, isOwner });
  router.push(toWishListItemRoute(item.id, tab));
}
