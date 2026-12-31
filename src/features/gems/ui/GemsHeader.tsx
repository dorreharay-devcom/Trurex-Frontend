import React from 'react';
import { Text, View } from 'react-native';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';
import { TabTopChrome } from '~/shared/ui/layout/TabTopChrome';
import {
  GEMS_TAB,
  GEMS_TAB_ORDER,
  GEMS_TAB_TITLES,
  type GemsTab,
} from '~/features/gems/config/tabs';

type Props = {
  activeTab: GemsTab;
  onChangeTab: (tab: GemsTab) => void;
  counts: Record<GemsTab, number | null>;
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  onCreate: (tab: GemsTab) => void;
};

function GemsHeader({
  activeTab,
  onChangeTab,
  counts,
  searchQuery,
  onChangeSearch,
  onCreate,
}: Props) {
  return (
    <TabTopChrome className="px-4">
      <SegmentedControl
        options={GEMS_TAB_ORDER.map((id) => ({
          id,
          label:
            counts[id] == null ? GEMS_TAB_TITLES[id] : `${GEMS_TAB_TITLES[id]} · ${counts[id]}`,
        }))}
        value={activeTab}
        onChange={onChangeTab}
      />

      {activeTab === GEMS_TAB.collections ? (
        <TabSearchRow
          value={searchQuery}
          onChangeText={onChangeSearch}
          placeholder="Search your collections..."
          trailingSlot={
            <NewItemButton
              accessibilityLabel="New collection"
              onPress={() => onCreate(GEMS_TAB.collections)}
            />
          }
        />
      ) : null}

      {activeTab === GEMS_TAB.wishlist ? (
        <View className="flex-row items-center justify-between">
          <Text accessibilityRole="header" className="font-display text-lg text-foreground">
            My wishlist
          </Text>
          <NewItemButton
            accessibilityLabel="Add a product to your wishlist"
            onPress={() => onCreate(GEMS_TAB.wishlist)}
          />
        </View>
      ) : null}

      {activeTab === GEMS_TAB.saved ? (
        <Text className="-mb-1 text-sm text-muted-foreground">
          These Rex aren&apos;t in a collection yet. You can add each one to any of your
          collections.
        </Text>
      ) : null}
    </TabTopChrome>
  );
}

export default GemsHeader;
