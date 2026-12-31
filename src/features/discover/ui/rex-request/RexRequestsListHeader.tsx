import React, { memo } from 'react';
import { AUDIENCE_FILTER_OPTIONS_NO_PRIVATE } from '~/features/discover/config/audienceFilters';
import { DISCOVER_TAB, type DiscoverTab } from '~/features/discover/config/tabs';
import type { BrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import { useCategories } from '~/features/discover/hooks/useCategories';
import DiscoverBrowseControls from '~/features/discover/ui/DiscoverBrowseControls';
import DiscoverTopChrome from '~/features/discover/ui/DiscoverTopChrome';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';

type Props = {
  filters: BrowseFilters;
  onChangeTab: (tab: DiscoverTab) => void;
  onCreateRexRequest?: () => void;
};

function RexRequestsListHeader({ filters, onChangeTab, onCreateRexRequest }: Props) {
  const categories = useCategories();

  return (
    <DiscoverTopChrome activeTab={DISCOVER_TAB.rexRequest} onChangeTab={onChangeTab}>
      <DiscoverBrowseControls
        filters={filters}
        categories={categories}
        searchPlaceholder="Search rex requests..."
        audienceOptions={AUDIENCE_FILTER_OPTIONS_NO_PRIVATE}
        showCategoryChips
        trailingSlot={
          <NewItemButton accessibilityLabel="Create Rex Request" onPress={onCreateRexRequest} />
        }
      />
    </DiscoverTopChrome>
  );
}

export default memo(RexRequestsListHeader);
