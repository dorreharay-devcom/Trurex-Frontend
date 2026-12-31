import React, { useCallback } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import UserWishListScreen from '~/features/wish-list/ui/full-list/UserWishListScreen';
import DeepLinkShell from '~/widgets/DeepLinkShell';
import { MAIN_TAB_HREF, TAB } from '~/shared/config/mainTabs';
import { useOriginTab } from '~/shared/hooks/useOriginTab';
import { openMainTab } from '~/shared/lib/mainTab';
import { openCreateRex } from '~/features/rex-create/lib/navigation';
import { openRex } from '~/shared/lib/navigation/rex';
import { openWishListItem } from '~/features/wish-list/lib/navigation';

function WishListPage() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const currentTab = useOriginTab(TAB.profile);
  const router = useRouter();
  const { activeProfileId } = useAccountMode();
  const isOwnProfile = activeProfileId === userId;

  const onBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(MAIN_TAB_HREF[currentTab]);
  }, [router, currentTab]);

  return (
    <DeepLinkShell
      currentTab={currentTab}
      onTabChange={(nextTab) => openMainTab(router, nextTab)}
      onRexPress={(rexId, options) => openRex(router, rexId, currentTab, options)}
    >
      <UserWishListScreen
        userId={userId}
        isOwnProfile={isOwnProfile}
        onBack={onBack}
        onNavigateToCreateRex={(source) => openCreateRex(router, { prefill: source })}
        onOpenWishListItem={(item, isOwner) => openWishListItem(router, item, isOwner, currentTab)}
      />
    </DeepLinkShell>
  );
}

export default function ProtectedWishListPage() {
  return (
    <ProtectedRoute>
      <WishListPage />
    </ProtectedRoute>
  );
}
