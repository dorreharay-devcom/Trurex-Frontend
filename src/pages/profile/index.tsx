import React, { useCallback } from 'react';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import ProfileView from '~/features/profile/ui/ProfileView';
import { useProfilePage } from '~/pages/profile/hooks/useProfilePage';
import DeepLinkShell from '~/widgets/DeepLinkShell';
import { TAB } from '~/shared/config/mainTabs';
import { Routes, toConnectionsRoute, toProfileItemsRoute } from '~/shared/config/routes';
import { openCollection } from '~/shared/lib/navigation/openCollection';
import { openRexRequest } from '~/shared/lib/navigation/rexRequest';
import { openUserWishList } from '~/features/wish-list/lib/navigation';

function ProfilePage() {
  const page = useProfilePage();

  const onEditProfile = useCallback(() => {
    page.router.push(Routes.ProfileEdit);
  }, [page.router]);

  return (
    <DeepLinkShell currentTab={TAB.profile} onTabChange={page.goToTab} onRexPress={page.openRex}>
      <ProfileView
        userId={page.userId}
        handle={page.handle}
        onBack={page.goBack}
        onRexPress={page.openRecommendation}
        onEditProfile={onEditProfile}
        onOpenCollection={(collectionId) => openCollection(page.router, collectionId, TAB.profile)}
        onOpenRexRequest={(requestId) => openRexRequest(page.router, requestId, TAB.profile)}
        onOpenWishList={(userId) => openUserWishList(page.router, userId, TAB.profile)}
        onOpenAllItems={(userId, section) => page.router.push(toProfileItemsRoute(userId, section))}
        onOpenConnections={(userId, tab) => page.router.push(toConnectionsRoute(userId, tab))}
        onOpenReferrals={() => page.router.push(Routes.Referrals)}
      />
    </DeepLinkShell>
  );
}

export default function ProtectedProfilePage() {
  return (
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  );
}
