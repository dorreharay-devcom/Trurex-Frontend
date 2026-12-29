import React, { type ReactNode } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import DeepLinkShell from '~/widgets/DeepLinkShell';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import type { Tab } from '~/shared/config/mainTabs';
import { openMainTab } from '~/shared/lib/mainTab';
import { openRex } from '~/shared/lib/navigation/createRex';

type Props = {
  currentTab: Tab;
  onClose: () => void;
  children: (close: () => void) => ReactNode;
};

function SheetPage({ currentTab, onClose, children }: Props) {
  const router = useRouter();
  const { height: windowHeight } = useWindowDimensions();
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: true,
    windowHeight,
    onClose,
  });

  return (
    <View className="flex-1">
      <DeepLinkShell
        currentTab={currentTab}
        onTabChange={(tab) => openMainTab(router, tab)}
        onRexPress={(rexId, options) => openRex(router, rexId, currentTab, options)}
      >
        <View className="flex-1" />
      </DeepLinkShell>
      <OverlayModal embedded onRequestClose={handleClose} contentTranslateY={sheetTranslateY}>
        {children(handleClose)}
      </OverlayModal>
    </View>
  );
}

export default SheetPage;
