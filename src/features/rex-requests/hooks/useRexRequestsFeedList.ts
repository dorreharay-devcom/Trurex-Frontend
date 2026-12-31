import { useMemo } from 'react';
import { useRexRequestsFeed } from '~/features/rex-requests/hooks/useRexRequestsFeed';
import { audienceFiltersToCircleParams } from '~/features/discover/config/audienceFilters';
import type { BrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import { useCategories } from '~/features/discover/hooks/useCategories';
import { DEFAULT_SEARCH_DEBOUNCE_MS, useDebouncedValue } from '~/shared/hooks/useDebouncedValue';

export function useRexRequestsFeedList({
  searchQuery,
  audienceFilter,
  categoryFilter,
}: BrowseFilters) {
  const { allCats } = useCategories();
  const debouncedSearchQuery = useDebouncedValue(searchQuery, DEFAULT_SEARCH_DEBOUNCE_MS);
  const categoryIds = useMemo(
    () =>
      allCats
        .filter((cat) => categoryFilter.includes(cat.code))
        .map((cat) => cat.serverId)
        .filter((id): id is string => Boolean(id)),
    [allCats, categoryFilter],
  );

  return useRexRequestsFeed({
    enabled: true,
    search: debouncedSearchQuery,
    circleFilter: audienceFiltersToCircleParams(audienceFilter) ?? [],
    categoryIds,
  });
}
