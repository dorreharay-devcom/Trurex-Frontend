import React, { useCallback } from 'react';
import { View } from 'react-native';
import DeepLinkBackdrop from '~/widgets/DeepLinkBackdrop';
import DeepLinkFallback from '~/widgets/DeepLinkFallback';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import WishListItemDetailHost from '~/features/wish-list/ui/detail/WishListItemDetailHost';
import { useDeleteWishListItem } from '~/features/wish-list/hooks/detail/useDeleteWishListItem';
import { useTriedThis } from '~/features/wish-list/hooks/detail/useTriedThis';
import { useWishListItemPage } from '~/pages/wish-list-item/hooks/useWishListItemPage';
import { useWishListItemPageNav } from '~/pages/wish-list-item/hooks/useWishListItemPageNav';
import { wishListItemFallbackMessage } from '~/pages/wish-list-item/lib/fallbackMessage';
import { openCreateRex } from '~/features/rex-create/lib/navigation';
import { openWishListWizard } from '~/features/wish-list/lib/navigation';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';

function WishListItemPage() {
  const nav = useWishListItemPageNav();
  const page = useWishListItemPage();
  const item = page.item;
  const fallbackMessage = wishListItemFallbackMessage(page);

  const onNavigateToCreateRex = useCallback(
    (source: AddYourOwnRecSource) => openCreateRex(nav.router, { prefill: source }),
    [nav.router],
  );

  const del = useDeleteWishListItem({
    itemId: item?.id ?? null,
    visible: item != null,
    onDeleted: nav.closeItem,
  });

  const triedThis = useTriedThis({
    item,
    onNavigateToCreateRex,
    onConfirm: nav.closeItem,
    onDeleted: () => {},
  });

  const onEdit = useCallback(() => {
    if (!item) return;
    openWishListWizard(nav.router, { kind: 'edit', item });
  }, [nav.router, item]);

  return (
    <View className="flex-1">
      <DeepLinkBackdrop
        currentTab={nav.currentTab}
        onTabChange={nav.changeTab}
        onRexPress={nav.openRex}
        fallback={
          fallbackMessage ? (
            <DeepLinkFallback
              message={fallbackMessage}
              actionLabel="Go to Gems"
              onAction={nav.goToGems}
            />
          ) : null
        }
      />
      <WishListItemDetailHost
        embedded
        visible={item != null}
        item={item}
        isOwner={page.isOwner}
        onClose={nav.closeItem}
        onDelete={del.openConfirm}
        del={del}
        triedThis={triedThis}
        onEdit={page.isOwner ? onEdit : undefined}
        onTriedThis={page.isOwner ? () => triedThis.open() : undefined}
      />
    </View>
  );
}

export default function ProtectedWishListItemPage() {
  return (
    <ProtectedRoute>
      <WishListItemPage />
    </ProtectedRoute>
  );
}
