import React, { type ReactNode } from 'react';
import { View } from 'react-native';
import DiscoverTabs from '~/features/discover/ui/DiscoverTabs';
import type { DiscoverTab } from '~/features/discover/config/tabs';

type Props = {
  activeTab: DiscoverTab;
  onChangeTab: (tab: DiscoverTab) => void;
  children?: ReactNode;
};

function DiscoverTopChrome({ activeTab, onChangeTab, children }: Props) {
  return (
    <View className="gap-3 pb-4 pt-3">
      <View className="px-4">
        <DiscoverTabs activeTab={activeTab} onChange={onChangeTab} />
      </View>
      {children}
    </View>
  );
}

export default DiscoverTopChrome;
