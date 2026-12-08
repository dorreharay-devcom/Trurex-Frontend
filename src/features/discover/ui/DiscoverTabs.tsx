import React from 'react';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';
import { DISCOVER_TABS, type DiscoverTab } from '~/features/discover/config/tabs';

type Props = {
  activeTab: DiscoverTab;
  onChange: (tab: DiscoverTab) => void;
};

const DiscoverTabs = ({ activeTab, onChange }: Props) => (
  <SegmentedControl options={DISCOVER_TABS} value={activeTab} onChange={onChange} />
);

export default DiscoverTabs;
