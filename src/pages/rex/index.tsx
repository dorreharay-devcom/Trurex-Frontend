import React, { useCallback } from 'react';
import { View } from 'react-native';
import DeepLinkBackdrop from '~/widgets/DeepLinkBackdrop';
import DeepLinkFallback from '~/widgets/DeepLinkFallback';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import RexDetailHost from '~/features/rex-detail/ui/RexDetailHost';
import { useRexPage } from '~/pages/rex/hooks/useRexPage';
import { useRexPageNav } from '~/pages/rex/hooks/useRexPageNav';
import { rexFallbackMessage } from '~/pages/rex/lib/fallbackMessage';
import { openCreateRex } from '~/features/rex-create/lib/navigation';
import { openWishListWizard } from '~/features/wish-list/lib/navigation';
import { wishListMediaFromRex } from '~/features/wish-list/lib/wishListMedia';
import type { RexDetailRow } from '~/features/rex-detail/types/rexDetail';
import { placeDisplayTitle } from '~/shared/lib/recommendation';
import type { Recommendation } from '~/shared/types/recommendation';
import type { AddYourOwnRecSource } from '~/features/rex-create';

function RexPage() {
  const nav = useRexPageNav();
  const page = useRexPage();
  const fallbackMessage = rexFallbackMessage(page);

  const onAddYourOwn = useCallback(
    (source: AddYourOwnRecSource) => {
      openCreateRex(nav.router, { prefill: source });
    },
    [nav.router],
  );

  const onEditRex = useCallback(
    (rexId: string) => {
      openCreateRex(nav.router, { editRexId: rexId });
    },
    [nav.router],
  );

  const onAddToWishList = useCallback(
    (rec: Recommendation, rexDetail: RexDetailRow | null) => {
      openWishListWizard(nav.router, {
        kind: 'fromRex',
        sourceRexId: rec.id,
        brandName: placeDisplayTitle(rec.title),
        productName: rec.productName ?? null,
        media: wishListMediaFromRex(rec, rexDetail),
      });
    },
    [nav.router],
  );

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
              actionLabel="Go to Discover"
              onAction={nav.goToDiscover}
            />
          ) : null
        }
      />
      <RexDetailHost
        embedded
        visible={page.recommendation != null || page.isLoading}
        recommendation={page.recommendation}
        loading={page.isLoading}
        onClose={nav.closeRex}
        onAuthorPress={nav.openAuthor}
        onUserPress={nav.openUser}
        onAddYourOwn={onAddYourOwn}
        onAddToWishList={onAddToWishList}
        onEditRex={onEditRex}
        onOpenBusinessPage={nav.openBusinessPage}
        scrollToComments={page.scrollToComments}
        scrollToCommentId={page.scrollToCommentId}
      />
    </View>
  );
}

export default function ProtectedRexPage() {
  return (
    <ProtectedRoute>
      <RexPage />
    </ProtectedRoute>
  );
}
