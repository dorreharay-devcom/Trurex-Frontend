import React, { type ComponentType } from 'react';
import { View } from 'react-native';
import type { SearchFiltersState } from '~/features/discover/hooks/useSearchFilters';
import type { FilterChipId } from '~/features/discover/lib/filterChips';
import FilterChipsRow from '~/features/discover/ui/search/FilterChipsRow';
import BudgetPanel from '~/features/discover/ui/search/BudgetPanel';
import QualityPanel from '~/features/discover/ui/search/QualityPanel';
import CategoryPanel from '~/features/discover/ui/search/CategoryPanel';
import TimePanel from '~/features/discover/ui/search/TimePanel';
import type { Category } from '~/features/discover/types';

type FilterBarProps = {
  filters: SearchFiltersState;
  allCats: Category[];
};

const FILTER_PANELS: Record<FilterChipId, ComponentType<FilterBarProps>> = {
  budget: BudgetPanel,
  quality: QualityPanel,
  category: CategoryPanel,
  time: TimePanel,
};

const FilterBar = ({ filters, allCats }: FilterBarProps) => {
  const Panel = filters.activeFilter ? FILTER_PANELS[filters.activeFilter] : null;

  return (
    <View className="mb-5">
      <FilterChipsRow filters={filters} allCats={allCats} />

      {Panel ? (
        <View className="p-4 bg-card border border-border rounded-xl mb-2">
          <Panel filters={filters} allCats={allCats} />
        </View>
      ) : null}
    </View>
  );
};

export default FilterBar;
