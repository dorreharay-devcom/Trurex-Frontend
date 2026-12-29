import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { PROFILE_SECTION_TITLES, parseProfileSection } from '~/features/profile/config/sections';
import ProfileAllItems from '~/features/profile/ui/all/ProfileAllItems';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes } from '~/shared/config/routes';
import { openRecommendation } from '~/shared/lib/navigation/createRex';
import { openCollection } from '~/shared/lib/navigation/openCollection';
import { openRexRequest } from '~/shared/lib/navigation/rexRequest';
import { firstRouteParam } from '~/shared/lib/navigation/routeIds';

function ProfileItemsPage() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    userId?: string | string[];
    section?: string | string[];
  }>();
  const userId = firstRouteParam(params.userId);
  const section = parseProfileSection(firstRouteParam(params.section));
  const { activeProfileId } = useAccountMode();

  return (
    <SheetPage
      currentTab={TAB.profile}
      onClose={() => (router.canGoBack() ? router.back() : router.replace(Routes.Profile))}
    >
      {(close) => (
        <>
          <DetailTopBar
            onBack={close}
            title={section ? PROFILE_SECTION_TITLES[section] : undefined}
          />
          {userId && section ? (
            <ProfileAllItems
              section={section}
              userId={userId}
              isOwnProfile={userId === activeProfileId}
              onRexPress={(rec) => openRecommendation(router, rec, TAB.profile)}
              onOpenCollection={(collectionId) => openCollection(router, collectionId, TAB.profile)}
              onOpenRexRequest={(requestId) => openRexRequest(router, requestId, TAB.profile)}
            />
          ) : null}
        </>
      )}
    </SheetPage>
  );
}

export default function ProtectedProfileItemsPage() {
  return (
    <ProtectedRoute>
      <ProfileItemsPage />
    </ProtectedRoute>
  );
}
