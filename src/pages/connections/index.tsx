import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import { parseUserConnectionTab } from '~/features/circles/config/connections';
import UserConnectionsList from '~/features/circles/ui/connections/UserConnectionsList';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes, toUserRoute } from '~/shared/config/routes';
import { firstRouteParam } from '~/shared/lib/navigation/routeIds';

function ConnectionsPage() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    userId?: string | string[];
    tab?: string | string[];
  }>();
  const userId = firstRouteParam(params.userId);
  const tab = parseUserConnectionTab(firstRouteParam(params.tab));

  return (
    <SheetPage
      currentTab={TAB.profile}
      onClose={() => (router.canGoBack() ? router.back() : router.replace(Routes.Profile))}
    >
      {(close) => (
        <>
          <DetailTopBar onBack={close} />
          {userId && tab ? (
            <UserConnectionsList
              userId={userId}
              initialTab={tab}
              onUserPress={(id) => router.push(toUserRoute(id))}
            />
          ) : null}
        </>
      )}
    </SheetPage>
  );
}

export default function ProtectedConnectionsPage() {
  return (
    <ProtectedRoute>
      <ConnectionsPage />
    </ProtectedRoute>
  );
}
