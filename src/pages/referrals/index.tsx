import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import DeepLinkShell from '~/widgets/DeepLinkShell';
import ReferralsScreen from '~/features/referrals/ui/ReferralsScreen';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { TAB } from '~/shared/config/mainTabs';
import { openMainTab } from '~/shared/lib/mainTab';
import { openRex } from '~/shared/lib/navigation/createRex';
import { Routes, toUserRoute } from '~/shared/config/routes';

function ReferralsPage() {
  const router = useRouter();
  const { height: windowHeight } = useWindowDimensions();
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: true,
    windowHeight,
    onClose: () => (router.canGoBack() ? router.back() : router.replace(Routes.Profile)),
  });

  return (
    <View className="flex-1">
      <DeepLinkShell
        currentTab={TAB.profile}
        onTabChange={(tab) => openMainTab(router, tab)}
        onRexPress={(rexId, options) => openRex(router, rexId, options)}
      >
        <View className="flex-1" />
      </DeepLinkShell>
      <OverlayModal embedded onRequestClose={handleClose} contentTranslateY={sheetTranslateY}>
        <DetailTopBar onBack={handleClose} />
        <ReferralsScreen onUserPress={(userId) => router.push(toUserRoute(userId))} />
      </OverlayModal>
    </View>
  );
}

export default function ProtectedReferralsPage() {
  return (
    <ProtectedRoute>
      <ReferralsPage />
    </ProtectedRoute>
  );
}
