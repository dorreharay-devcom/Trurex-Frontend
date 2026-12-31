import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import CollectionDetailRoute from '~/features/collections/ui/CollectionDetailRoute';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import DeepLinkBackdrop from '~/widgets/DeepLinkBackdrop';
import { TAB } from '~/shared/config/mainTabs';
import { useOriginTab } from '~/shared/hooks/useOriginTab';
import { openMainTab } from '~/shared/lib/mainTab';
import { openRex } from '~/shared/lib/navigation/createRex';

function CollectionPage() {
  const router = useRouter();
  const currentTab = useOriginTab(TAB.faves);

  return (
    <View className="flex-1">
      <DeepLinkBackdrop
        currentTab={currentTab}
        onTabChange={(tab) => openMainTab(router, tab)}
        onRexPress={(rexId, options) => openRex(router, rexId, currentTab, options)}
      />
      <CollectionDetailRoute />
    </View>
  );
}

export default function ProtectedCollectionPage() {
  return (
    <ProtectedRoute>
      <CollectionPage />
    </ProtectedRoute>
  );
}
