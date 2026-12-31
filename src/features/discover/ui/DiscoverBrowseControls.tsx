import React, { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import type { AudienceFilterId } from '~/features/discover/config/audienceFilters';
import type { BrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import type { CategoriesState } from '~/features/discover/hooks/useCategories';
import CategoryChipsRow from '~/features/discover/ui/categories/CategoryChipsRow';
import DiscoverFilterButton from '~/features/discover/ui/filters/DiscoverFilterButton';
import DiscoverFiltersSheet, {
  type TrendingFilter,
} from '~/features/discover/ui/filters/DiscoverFiltersSheet';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';

type Props = {
  filters: BrowseFilters;
  categories: CategoriesState;
  searchPlaceholder: string;
  audienceOptions: readonly { id: AudienceFilterId; label: string }[];
  showCategoryChips: boolean;
  trending?: TrendingFilter;
  trailingSlot?: ReactNode;
};

function DiscoverBrowseControls({
  filters,
  categories,
  searchPlaceholder,
  audienceOptions,
  showCategoryChips,
  trending,
  trailingSlot,
}: Props) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCount =
    filters.audienceFilter.length + filters.categoryFilter.length + (trending?.activeTag ? 1 : 0);

  const clearAll = () => {
    filters.clearFilters();
    trending?.onClearTag();
  };

  return (
    <View className="gap-3">
      <View className="px-4">
        <TabSearchRow
          value={filters.searchQuery}
          onChangeText={filters.setSearchQuery}
          placeholder={searchPlaceholder}
          filterSlot={
            <DiscoverFilterButton activeCount={activeCount} onPress={() => setFiltersOpen(true)} />
          }
          trailingSlot={trailingSlot}
        />
      </View>
      {showCategoryChips ? (
        <CategoryChipsRow
          cats={categories.pinnedFirstCats}
          pending={categories.categoriesPending}
          activeCategory={filters.categoryFilter}
          onSelectCategory={filters.toggleCategory}
          onClear={filters.clearCategories}
        />
      ) : null}
      <DiscoverFiltersSheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        onClearAll={clearAll}
        audienceOptions={audienceOptions}
        audienceSelected={filters.audienceFilter}
        onToggleAudience={filters.toggleAudience}
        categories={categories}
        activeCategory={filters.categoryFilter}
        onToggleCategory={filters.toggleCategory}
        trending={trending}
      />
    </View>
  );
}

export default DiscoverBrowseControls;
