import React from 'react';
import { Text, View } from 'react-native';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';
import {
  GEMS_TAB,
  GEMS_TAB_ORDER,
  GEMS_TAB_TITLES,
  type GemsTab,
} from '~/features/gems/config/tabs';

const NEW_LABELS: Partial<Record<GemsTab, string>> = {
  collections: 'New collection',
  wishlist: 'Add a product to your wishlist',
};

type Props = {
  activeTab: GemsTab;
  onChangeTab: (tab: GemsTab) => void;
  counts: Record<GemsTab, number>;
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
  const newLabel = NEW_LABELS[activeTab];

  return (
    <View className="gap-4 px-4 pb-4 pt-5">
      <SegmentedControl
        options={GEMS_TAB_ORDER.map((id) => ({
          id,
          label: `${GEMS_TAB_TITLES[id]} · ${counts[id]}`,
        }))}
        value={activeTab}
        onChange={onChangeTab}
      />

      <TabSearchRow
        value={searchQuery}
        onChangeText={onChangeSearch}
        placeholder="Search your gems..."
        trailingSlot={
          newLabel ? (
            <NewItemButton accessibilityLabel={newLabel} onPress={() => onCreate(activeTab)} />
          ) : null
        }
      />

      {activeTab === GEMS_TAB.unsorted ? (
        <Text className="-mb-1 text-xs text-muted-foreground">
          Rex you saved but haven&apos;t added to a collection yet
        </Text>
      ) : null}
    </View>
  );
}

export default GemsHeader;
