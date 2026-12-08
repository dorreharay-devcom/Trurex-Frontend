import React from 'react';
import { View } from 'react-native';
import { CONNECTION_TAB_LABEL } from '~/features/circles/config/connections';
import { connectionCountLabel } from '~/features/circles/lib/labels';
import type { ConnectionScopeTab, ConnectionsByTab } from '~/features/circles/types/connections';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';

type Props = {
  tabs: readonly ConnectionScopeTab[];
  active: ConnectionScopeTab;
  onChange: (tab: ConnectionScopeTab) => void;
  byTab: ConnectionsByTab;
};

const ConnectionScopeTabs = ({ tabs, active, onChange, byTab }: Props) => {
  const options = tabs.map((tab) => {
    const list = byTab[tab];
    const count = list.isInitialLoading
      ? '…'
      : connectionCountLabel(list.rows.length, list.hasNextPage);
    return { id: tab, label: `${CONNECTION_TAB_LABEL[tab]} · ${count}` };
  });

  return (
    <View className="mb-4">
      <SegmentedControl options={options} value={active} onChange={onChange} />
    </View>
  );
};

export default ConnectionScopeTabs;
