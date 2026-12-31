import { useMemo } from 'react';
import { useHasPeopleSuggestions } from '~/features/circles/hooks/data/usePeopleSuggestions';
import type { BrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import { useCategoryTagFilter } from '~/features/discover/hooks/useCategoryTagFilter';
import { useFeed } from '~/features/discover/hooks/useFeed';
import { useSearch } from '~/features/discover/hooks/useSearch';
import type { SearchFiltersState } from '~/features/discover/hooks/useSearchFilters';
import { buildDiscoverFeedItems } from '~/features/discover/lib/buildDiscoverFeedItems';
import { ALL_CATEGORIES } from '~/features/discover/types';
import { DEFAULT_SEARCH_DEBOUNCE_MS, useDebouncedValue } from '~/shared/hooks/useDebouncedValue';
import { soleItem } from '~/shared/lib/data/soleItem';

type UseLatestRexFeedArgs = {
  filters: BrowseFilters;
  searchFilters: SearchFiltersState;
};

export function useLatestRexFeed({ filters, searchFilters }: UseLatestRexFeedArgs) {
  const { searchQuery, audienceFilter, categoryFilter } = filters;
  const debouncedSearchQuery = useDebouncedValue(searchQuery, DEFAULT_SEARCH_DEBOUNCE_MS);
  const { activeTag } = useCategoryTagFilter();

  const search = useSearch({
    searchQuery: debouncedSearchQuery,
    activeCategory: soleItem(categoryFilter) ?? ALL_CATEGORIES,
    filters: searchFilters,
  });
  const isSearching = search.hasSearch;
  const feed = useFeed({
    categoryFilter,
    activeTag,
    circleFilter: audienceFilter,
    enabled: !isSearching,
  });
  const hasPeopleSuggestions = useHasPeopleSuggestions(!isSearching);
  const source = isSearching ? search : feed;

  const items = useMemo(
    () =>
      buildDiscoverFeedItems(source.rows, {
        includePeopleSuggestions: hasPeopleSuggestions && !isSearching,
      }),
    [source.rows, hasPeopleSuggestions, isSearching],
  );

  return {
    items,
    isSearching,
    isLoading: source.isLoading,
    isError: source.isError,
    refetch: source.refetch,
    refresh: source.refresh,
    loadMore: feed.loadMore,
    isFetchingNextPage: !isSearching && feed.isFetchingNextPage,
    isFetchNextPageError: !isSearching && feed.isFetchNextPageError,
    retryNextPage: feed.retryNextPage,
  };
}
