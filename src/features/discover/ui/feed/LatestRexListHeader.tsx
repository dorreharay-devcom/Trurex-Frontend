import React, { memo } from 'react';
import { AUDIENCE_FILTER_OPTIONS } from '~/features/discover/config/audienceFilters';
import { DISCOVER_TAB, type DiscoverTab } from '~/features/discover/config/tabs';
import type { BrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import { useCategories } from '~/features/discover/hooks/useCategories';
import type { SearchFiltersState } from '~/features/discover/hooks/useSearchFilters';
import { useTrendingFilter } from '~/features/discover/hooks/useTrendingFilter';
import DiscoverBrowseControls from '~/features/discover/ui/DiscoverBrowseControls';
import DiscoverTopChrome from '~/features/discover/ui/DiscoverTopChrome';
import FeedListHeader from '~/features/discover/ui/feed/FeedListHeader';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';

type Props = {
  filters: BrowseFilters;
  searchFilters: SearchFiltersState;
  isSearching: boolean;
  isLoading: boolean;
  onChangeTab: (tab: DiscoverTab) => void;
  onCreateRex?: () => void;
};

function LatestRexListHeader({
  filters,
  searchFilters,
  isSearching,
  isLoading,
  onChangeTab,
  onCreateRex,
}: Props) {
  const categories = useCategories();
  const trending = useTrendingFilter();

  return (
    <>
      <DiscoverTopChrome activeTab={DISCOVER_TAB.latestRex} onChangeTab={onChangeTab}>
        <DiscoverBrowseControls
          filters={filters}
          categories={categories}
          searchPlaceholder="Search rex..."
          audienceOptions={AUDIENCE_FILTER_OPTIONS}
          showCategoryChips={!isSearching}
          trending={trending}
          trailingSlot={<NewItemButton accessibilityLabel="Add Rex" onPress={onCreateRex} />}
        />
      </DiscoverTopChrome>
      <FeedListHeader
        hasSearch={isSearching}
        filters={searchFilters}
        categories={categories}
        isLoading={isLoading}
      />
    </>
  );
}

export default memo(LatestRexListHeader);
