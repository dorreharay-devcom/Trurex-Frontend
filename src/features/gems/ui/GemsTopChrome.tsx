import React, { type ReactNode } from 'react';
import type { GemsTab } from '~/features/gems/config/tabs';
import { gemsTabOptions, type GemsTabCounts } from '~/features/gems/lib/tabs';
import { TabTopChrome } from '~/shared/ui/layout/TabTopChrome';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';

type Props = {
  activeTab: GemsTab;
  counts: GemsTabCounts;
  onChangeTab: (tab: GemsTab) => void;
  children: ReactNode;
};

function GemsTopChrome({ activeTab, counts, onChangeTab, children }: Props) {
  return (
    <TabTopChrome className="px-4">
      <SegmentedControl options={gemsTabOptions(counts)} value={activeTab} onChange={onChangeTab} />
      {children}
    </TabTopChrome>
  );
}

export default GemsTopChrome;
