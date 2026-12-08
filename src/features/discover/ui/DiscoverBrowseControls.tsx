import React, { useMemo, useState, type ReactNode } from 'react';
import { View } from 'react-native';
import CategoryChipsRow from '~/features/discover/ui/categories/CategoryChipsRow';
import DiscoverFilterButton from '~/features/discover/ui/filters/DiscoverFilterButton';
import DiscoverFiltersSheet, {
  type TrendingFilter,
} from '~/features/discover/ui/filters/DiscoverFiltersSheet';
import TabSearchRow from '~/features/discover/ui/search/TabSearchRow';
import type { CategoriesState } from '~/features/discover/hooks/useCategories';

type Props<T extends string> = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  audienceOptions: readonly { id: T; label: string }[];
  audienceSelected: readonly T[];
  onAudienceChange: (selected: T[]) => void;
  categories: CategoriesState;
  activeCategory: readonly string[];
  onToggleCategory: (code: string) => void;
  onClearCategories: () => void;
  showCategoryChips: boolean;
  trending?: TrendingFilter;
  trailingSlot?: ReactNode;
};

function DiscoverBrowseControls<T extends string>({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  audienceOptions,
  audienceSelected,
  onAudienceChange,
  categories,
  activeCategory,
  onToggleCategory,
  onClearCategories,
  showCategoryChips,
  trending,
  trailingSlot,
}: Props<T>) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const orderedCats = useMemo(
    () => [...categories.pinnedCats, ...categories.remainingCats],
    [categories.pinnedCats, categories.remainingCats],
  );

  const activeCount =
    audienceSelected.length + activeCategory.length + (trending?.activeTag ? 1 : 0);

  const toggleAudience = (id: T) =>
    onAudienceChange(
      audienceSelected.includes(id)
        ? audienceSelected.filter((existing) => existing !== id)
        : [...audienceSelected, id],
    );

  const clearAll = () => {
    onAudienceChange([]);
    onClearCategories();
    trending?.onClearTag();
  };

  return (
    <View className="gap-3">
      <View className="px-4">
        <TabSearchRow
          value={searchValue}
          onChangeText={onSearchChange}
          placeholder={searchPlaceholder}
          filterSlot={
            <DiscoverFilterButton activeCount={activeCount} onPress={() => setFiltersOpen(true)} />
          }
          trailingSlot={trailingSlot}
        />
      </View>
      {showCategoryChips ? (
        <CategoryChipsRow
          cats={orderedCats}
          pending={categories.categoriesPending}
          activeCategory={activeCategory}
          onSelectCategory={onToggleCategory}
          onClear={onClearCategories}
        />
      ) : null}
      <DiscoverFiltersSheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        onClearAll={clearAll}
        audienceOptions={audienceOptions}
        audienceSelected={audienceSelected}
        onToggleAudience={toggleAudience}
        categories={categories}
        activeCategory={activeCategory}
        onToggleCategory={onToggleCategory}
        trending={trending}
      />
    </View>
  );
}

export default DiscoverBrowseControls;
