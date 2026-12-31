import React, { type ReactNode } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import DeepLinkBackdrop from '~/widgets/DeepLinkBackdrop';
import PageSheet from '~/widgets/PageSheet';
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

  return (
    <View className="flex-1">
      <DeepLinkBackdrop
        currentTab={currentTab}
        onTabChange={(tab) => openMainTab(router, tab)}
        onRexPress={(rexId, options) => openRex(router, rexId, currentTab, options)}
      />
      <PageSheet onClose={onClose}>{children}</PageSheet>
    </View>
  );
}

export default SheetPage;
