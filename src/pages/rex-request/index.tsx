import React from 'react';
import { View } from 'react-native';
import DeepLinkBackdrop from '~/widgets/DeepLinkBackdrop';
import DeepLinkFallback from '~/widgets/DeepLinkFallback';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import RexRequestDetailHost from '~/features/rex-requests/ui/detail/RexRequestDetailHost';
import { useRexRequestPage } from '~/pages/rex-request/hooks/useRexRequestPage';
import { useRexRequestPageNav } from '~/pages/rex-request/hooks/useRexRequestPageNav';
import { rexRequestFallbackMessage } from '~/pages/rex-request/lib/fallbackMessage';

function RexRequestPage() {
  const nav = useRexRequestPageNav();
  const page = useRexRequestPage();
  const fallbackMessage = rexRequestFallbackMessage(page);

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
      <RexRequestDetailHost
        embedded
        visible={page.request != null || page.isLoading}
        request={page.request}
        loading={page.isLoading}
        onClose={nav.closeRexRequest}
        onUserPress={nav.openUser}
        onEditRequest={nav.openEditRexRequest}
        onOpenRex={nav.openRex}
      />
    </View>
  );
}

export default function ProtectedRexRequestPage() {
  return (
    <ProtectedRoute>
      <RexRequestPage />
    </ProtectedRoute>
  );
}
