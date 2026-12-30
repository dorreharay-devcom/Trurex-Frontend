import React from 'react';
import { ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isWeb } from '~/shared/lib/ui/platform';
import BottomSheet from '~/shared/ui/overlay/BottomSheet';
import SheetHeader from '~/features/collections/ui/common/SheetHeader';
import AudienceFilterOptionsList from '~/features/discover/ui/filters/AudienceFilterOptionsList';
import PinnedCategoriesRow from '~/features/discover/ui/categories/PinnedCategoriesRow';
import AllCategoriesSection from '~/features/discover/ui/categories/AllCategoriesSection';
import TrendingTags from '~/features/discover/ui/feed/TrendingTags';
import type { CategoriesState } from '~/features/discover/hooks/useCategories';
import type { TagRow } from '~/features/discover/api/tagsApi';

const SCROLL_MAX_HEIGHT_RATIO = 0.6;

export type TrendingFilter = {
  tags: readonly TagRow[] | undefined;
  tagsPending: boolean;
  activeTag: string | null;
  onToggleTag: (slug: string) => void;
  onClearTag: () => void;
};

type Props<T extends string> = {
  open: boolean;
  onClose: () => void;
  onClearAll: () => void;
  audienceOptions: readonly { id: T; label: string }[];
  audienceSelected: readonly T[];
  onToggleAudience: (id: T) => void;
  categories: CategoriesState;
  activeCategory: readonly string[];
  onToggleCategory: (code: string) => void;
  trending?: TrendingFilter;
};

function DiscoverFiltersSheet<T extends string>({
  open,
  onClose,
  onClearAll,
  audienceOptions,
  audienceSelected,
  onToggleAudience,
  categories,
  activeCategory,
  onToggleCategory,
  trending,
}: Props<T>) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return (
    <BottomSheet open={open} onClose={onClose}>
      <SheetHeader title="Filters" actionLabel="Clear all" busy={false} onAction={onClearAll} />
      <ScrollView
        style={{ maxHeight: height * SCROLL_MAX_HEIGHT_RATIO }}
        contentContainerClassName="gap-6 px-4 py-4"
        showsVerticalScrollIndicator={false}
      >
        {trending ? (
          <TrendingTags
            tags={trending.tags}
            pending={trending.tagsPending}
            activeTag={trending.activeTag}
            onToggleTag={trending.onToggleTag}
          />
        ) : null}
        {categories.pinnedCats.length > 0 ? (
          <PinnedCategoriesRow
            cats={categories.pinnedCats}
            activeCategory={activeCategory}
            onSelectCategory={onToggleCategory}
            onUnpin={(serverId) => categories.togglePin(serverId, true)}
          />
        ) : null}
        <AllCategoriesSection
          allCats={categories.allCats}
          remainingCats={categories.remainingCats}
          hasPinned={categories.pinnedCats.length > 0}
          activeCategory={activeCategory}
          categoriesPending={categories.categoriesPending}
          isPinned={categories.isPinned}
          isTogglingPin={categories.isTogglingPin}
          onSelectCategory={onToggleCategory}
          onTogglePin={categories.togglePin}
        />
        <View>
          <AudienceFilterOptionsList
            options={audienceOptions}
            selected={audienceSelected}
            onSelect={onToggleAudience}
          />
        </View>
      </ScrollView>
      <View
        className="border-t border-border p-4"
        style={isWeb ? undefined : { paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <TouchableOpacity
          onPress={onClose}
          activeOpacity={0.85}
          accessibilityRole="button"
          className="w-full items-center rounded-xl bg-primary py-3"
        >
          <Text className="text-sm font-semibold text-primary-foreground">Show results</Text>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

export default DiscoverFiltersSheet;
