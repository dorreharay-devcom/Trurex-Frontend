import React from 'react';
import { Text, View } from 'react-native';
import { ClearableSearchInput } from '~/shared/ui/primitives/ClearableSearchInput';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';
import {
  GEMS_TAB,
  GEMS_TAB_ORDER,
  GEMS_TAB_TITLES,
  type GemsTab,
} from '~/features/gems/config/tabs';
import {
  Theme,
  textFieldCaretStyle,
  textFieldSingleLineDefaultHeightStyle,
  textFieldSingleLineStyle,
} from '~/shared/theme/Theme';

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

      <View className="flex-row items-center gap-2">
        <ClearableSearchInput
          value={searchQuery}
          onChangeText={onChangeSearch}
          placeholder="Search your gems..."
          placeholderTextColor={Theme.colors.muted}
          containerClassName="flex-1"
          iconColor={Theme.colors.muted}
          clearIconColor={Theme.colors.muted}
          inputClassName="h-10 w-full rounded-xl bg-muted/50 pl-9 pr-10 text-sm text-foreground"
          inputStyle={[
            textFieldCaretStyle,
            textFieldSingleLineStyle,
            textFieldSingleLineDefaultHeightStyle,
          ]}
          multiline={false}
          numberOfLines={1}
          scrollEnabled={false}
        />
        {newLabel ? (
          <NewItemButton accessibilityLabel={newLabel} onPress={() => onCreate(activeTab)} />
        ) : null}
      </View>

      {activeTab === GEMS_TAB.unsorted ? (
        <Text className="-mb-1 text-xs text-muted-foreground">
          Rex you saved but haven&apos;t added to a collection yet
        </Text>
      ) : null}
    </View>
  );
}

export default GemsHeader;
