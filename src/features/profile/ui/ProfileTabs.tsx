import React from 'react';
import { View } from 'react-native';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';
import { PROFILE_TAB, PROFILE_TABS, type ProfileTab } from '~/features/profile/config/tabs';

type Props = {
  activeTab: ProfileTab;
  onChange: (tab: ProfileTab) => void;
  rexCount: number;
  collectionsCount: number;
  rexRequestsCount: number;
};

function tabLabel(
  tabId: ProfileTab,
  rexCount: number,
  collectionsCount: number,
  rexRequestsCount: number,
): string {
  if (tabId === PROFILE_TAB.recs) return `Rex · ${rexCount}`;
  if (tabId === PROFILE_TAB.collections) return `Collections · ${collectionsCount}`;
  if (tabId === PROFILE_TAB.rexRequests) return `Requests · ${rexRequestsCount}`;
  return tabId;
}

const ProfileTabs = ({
  activeTab,
  onChange,
  rexCount,
  collectionsCount,
  rexRequestsCount,
}: Props) => (
  <View className="px-4 pt-5">
    <SegmentedControl
      options={PROFILE_TABS.map((tab) => ({
        id: tab.id,
        label: tabLabel(tab.id, rexCount, collectionsCount, rexRequestsCount),
      }))}
      value={activeTab}
      onChange={onChange}
    />
  </View>
);

export default ProfileTabs;
