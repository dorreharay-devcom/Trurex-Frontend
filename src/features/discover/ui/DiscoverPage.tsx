import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import type { ListRenderItem } from '@shopify/flash-list';
import { FeedList } from '~/shared/ui/layout/FeedList';
import AddToCollectionSheet from '~/features/collections/ui/AddToCollectionSheet';
import PeopleYouMayKnowSection from '~/features/circles/ui/people/PeopleYouMayKnowSection';
import { useHasPeopleSuggestions } from '~/features/circles/hooks/data/usePeopleSuggestions';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import RecommendationCard from '~/features/discover/ui/feed/RecommendationCard';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';
import {
  buildDiscoverFeedItems,
  PEOPLE_SUGGESTIONS_AFTER_REX_COUNT,
  type DiscoverFeedItem,
} from '~/features/discover/lib/buildDiscoverFeedItems';
import { useCategories } from '~/features/discover/hooks/useCategories';
import { useCategoryTagFilter } from '~/features/discover/hooks/useCategoryTagFilter';
import { useTrendingTags } from '~/features/discover/hooks/useTrendingTags';
import { useFeed } from '~/features/discover/hooks/useFeed';
import { ALL_CATEGORIES } from '~/features/discover/types';
import { useSaveToCollection } from '~/features/discover/hooks/useSaveToCollection';
import { useScrollTop } from '~/features/discover/hooks/useScrollTop';
import { useSearch } from '~/features/discover/hooks/useSearch';
import { useSearchFilters } from '~/features/discover/hooks/useSearchFilters';
import { DEFAULT_SEARCH_DEBOUNCE_MS, useDebouncedValue } from '~/shared/hooks/useDebouncedValue';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';
import { webCardStyle } from '~/shared/lib/ui/styles';
import { DISCOVER_TAB, type DiscoverTab } from '~/features/discover/config/tabs';
import DiscoverTopChrome from '~/features/discover/ui/DiscoverTopChrome';
import DiscoverBrowseControls from '~/features/discover/ui/DiscoverBrowseControls';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';
import {
  AUDIENCE_FILTER_OPTIONS,
  AUDIENCE_FILTER_OPTIONS_NO_PRIVATE,
  type AudienceFilterId,
} from '~/features/discover/config/audienceFilters';
import RexRequestEmptyState from '~/features/discover/ui/rex-request/RexRequestEmptyState';
import RexRequestFeedSkeleton from '~/features/discover/ui/rex-request/RexRequestFeedSkeleton';
import DiscoverCollectionsTab from '~/features/discover/ui/collections/DiscoverCollectionsTab';
import EmptyState from '~/features/discover/ui/feed/EmptyState';
import FeedFooterSpinner from '~/features/discover/ui/feed/FeedFooterSpinner';
import FeedListHeader from '~/features/discover/ui/feed/FeedListHeader';
import ScrollTopButton from '~/features/discover/ui/feed/ScrollTopButton';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import { useRexRequestsFeedList } from '~/features/rex-requests/hooks/useRexRequestsFeedList';
import RexRequestCard from '~/features/rex-requests/ui/feed/RexRequestCard';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import { FAB_SCROLL_CLEARANCE } from '~/shared/config/layout';

type DiscoverPageProps = {
  onRecommendationPress?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
  onUserPress?: (userId: string) => void;
  onCreateRex?: () => void;
  onCreateRexRequest?: () => void;
  onOpenRexRequest?: (requestId: string) => void;
  onOpenCollection?: (collectionId: string) => void;
};

const rexRequestKeyExtractor = (item: RexRequestRow) => item.id;

type FeedRowProps = {
  item: Recommendation;
  onTap?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
  onSave: (rec: Recommendation) => void;
};

const FeedRow = memo(function FeedRow({ item, onTap, onSave }: FeedRowProps) {
  return (
    <View className="px-4 mb-4" style={webCardStyle}>
      <RecommendationCard recommendation={item} onTap={onTap} onSave={onSave} />
    </View>
  );
});

const keyExtractor = (item: DiscoverFeedItem) => item.id;
const getItemType = (item: DiscoverFeedItem) => item.type;

const DiscoverPage = ({
  onRecommendationPress,
  onUserPress,
  onCreateRex,
  onCreateRexRequest,
  onOpenRexRequest,
  onOpenCollection,
}: DiscoverPageProps) => {
  const [activeTab, setActiveTab] = useState<DiscoverTab>(DISCOVER_TAB.latestRex);
  const [latestRexSearch, setLatestRexSearch] = useState('');
  const [circleFilter, setCircleFilter] = useState<AudienceFilterId[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const scroll = useScrollTop<DiscoverFeedItem>();
  const rexRequestScroll = useScrollTop<RexRequestRow>();
  const { hideScrollTop: hideLatestRexScrollTop } = scroll;
  const { hideScrollTop: hideRexRequestScrollTop } = rexRequestScroll;
  const changeTab = useCallback(
    (tab: DiscoverTab) => {
      hideLatestRexScrollTop();
      hideRexRequestScrollTop();
      setActiveTab(tab);
    },
    [hideLatestRexScrollTop, hideRexRequestScrollTop],
  );
  const pendingScrollRestoreRef = useRef<number | null>(null);
  const toggleCategory = useCallback(
    (code: string) => {
      pendingScrollRestoreRef.current = scroll.offsetRef.current;
      setCategoryFilter((prev) =>
        prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
      );
    },
    [scroll.offsetRef],
  );
  const clearCategories = useCallback(() => {
    pendingScrollRestoreRef.current = scroll.offsetRef.current;
    setCategoryFilter([]);
  }, [scroll.offsetRef]);
  const debouncedLatestRexSearch = useDebouncedValue(latestRexSearch, DEFAULT_SEARCH_DEBOUNCE_MS);
  const categories = useCategories();
  const rexRequests = useRexRequestsFeedList({
    enabled: activeTab === DISCOVER_TAB.rexRequest,
    categories,
  });

  const { activeTag, toggleTag, clearTag } = useCategoryTagFilter();
  const { data: trendingTags, isPending: trendingTagsPending } = useTrendingTags();
  const trending = useMemo(
    () => ({
      tags: trendingTags,
      tagsPending: trendingTagsPending,
      activeTag,
      onToggleTag: toggleTag,
      onClearTag: clearTag,
    }),
    [trendingTags, trendingTagsPending, activeTag, toggleTag, clearTag],
  );

  const filters = useSearchFilters();
  const searchCategoryId = categoryFilter.length === 1 ? categoryFilter[0]! : ALL_CATEGORIES;
  const search = useSearch({
    searchQuery: debouncedLatestRexSearch,
    activeCategory: searchCategoryId,
    filters,
  });
  const feed = useFeed({ categoryFilter, activeTag, circleFilter, enabled: !search.hasSearch });
  const save = useSaveToCollection();

  const source = search.hasSearch ? search : feed;
  const latestRexPull = usePullToRefresh(source.refresh);
  const rexRequestPull = usePullToRefresh(rexRequests.feed.refresh);
  const isLoading = source.isLoading;
  const isError = source.isError;
  const rows = useMemo(
    () => (isLoading && source.rows.length === 0 ? [] : source.rows),
    [isLoading, source.rows],
  );

  const hasPeopleSuggestions = useHasPeopleSuggestions(
    activeTab === DISCOVER_TAB.latestRex && !search.hasSearch,
  );
  const includePeopleSuggestions =
    hasPeopleSuggestions && !search.hasSearch && rows.length >= PEOPLE_SUGGESTIONS_AFTER_REX_COUNT;

  const feedItems = useMemo(
    () => buildDiscoverFeedItems(rows, { includePeopleSuggestions }),
    [rows, includePeopleSuggestions],
  );

  useEffect(() => {
    const offset = pendingScrollRestoreRef.current;
    if (offset == null) return;
    pendingScrollRestoreRef.current = null;
    scroll.listRef.current?.scrollToOffset({ offset, animated: false });
  }, [feedItems, scroll.listRef]);

  const onSave = save.openForRec;
  const onTap = onRecommendationPress;

  const renderItem = useCallback<ListRenderItem<DiscoverFeedItem>>(
    ({ item }) => {
      if (item.type === 'people_suggestions') {
        return <PeopleYouMayKnowSection enabled embedInFeed onUserPress={onUserPress} />;
      }
      return <FeedRow item={item.recommendation} onTap={onTap} onSave={onSave} />;
    },
    [onTap, onSave, onUserPress],
  );

  const listHeader = useMemo(
    () => (
      <>
        <DiscoverTopChrome activeTab={activeTab} onChangeTab={changeTab}>
          <DiscoverBrowseControls
            searchValue={latestRexSearch}
            onSearchChange={setLatestRexSearch}
            searchPlaceholder="Search rex..."
            audienceOptions={AUDIENCE_FILTER_OPTIONS}
            audienceSelected={circleFilter}
            onAudienceChange={setCircleFilter}
            categories={categories}
            activeCategory={categoryFilter}
            onToggleCategory={toggleCategory}
            onClearCategories={clearCategories}
            showCategoryChips={!search.hasSearch}
            trending={trending}
            trailingSlot={<NewItemButton accessibilityLabel="Add Rex" onPress={onCreateRex} />}
          />
        </DiscoverTopChrome>
        <FeedListHeader
          hasSearch={search.hasSearch}
          filters={filters}
          categories={categories}
          isLoading={isLoading}
        />
      </>
    ),
    [
      activeTab,
      changeTab,
      search.hasSearch,
      categories,
      categoryFilter,
      toggleCategory,
      clearCategories,
      trending,
      latestRexSearch,
      circleFilter,
      filters,
      isLoading,
      onCreateRex,
    ],
  );

  const listEmpty = useMemo(() => {
    if (isError) {
      return (
        <QueryErrorState
          title={search.hasSearch ? "Couldn't search" : "Couldn't load recommendations"}
          onRetry={source.refetch}
        />
      );
    }
    return <EmptyState loading={isLoading} onCreateRex={onCreateRex} />;
  }, [isError, isLoading, onCreateRex, search.hasSearch, source.refetch]);

  const listFooter = useMemo(() => {
    if (search.hasSearch) return null;
    if (feed.isFetchNextPageError) {
      return <QueryErrorState compact title="Couldn't load more" onRetry={feed.retryNextPage} />;
    }
    return <FeedFooterSpinner visible={feed.isFetchingNextPage} />;
  }, [search.hasSearch, feed.isFetchNextPageError, feed.retryNextPage, feed.isFetchingNextPage]);

  const contentContainerStyle = useMemo(
    () => [webContainerStyle, { paddingBottom: FAB_SCROLL_CLEARANCE }],
    [],
  );

  const rexRequestRenderItem = useCallback<ListRenderItem<RexRequestRow>>(
    ({ item }) => (
      <View className="px-4 mb-4" style={webCardStyle}>
        <RexRequestCard request={item} onPress={() => onOpenRexRequest?.(item.id)} />
      </View>
    ),
    [onOpenRexRequest],
  );

  const rexRequestListHeader = useMemo(
    () => (
      <DiscoverTopChrome activeTab={activeTab} onChangeTab={changeTab}>
        <DiscoverBrowseControls
          searchValue={rexRequests.searchQuery}
          onSearchChange={rexRequests.setSearchQuery}
          searchPlaceholder="Search rex requests..."
          audienceOptions={AUDIENCE_FILTER_OPTIONS_NO_PRIVATE}
          audienceSelected={rexRequests.circleFilter}
          onAudienceChange={rexRequests.setCircleFilter}
          categories={categories}
          activeCategory={rexRequests.categoryFilter}
          onToggleCategory={rexRequests.toggleCategory}
          onClearCategories={rexRequests.clearCategories}
          showCategoryChips
          trailingSlot={
            <NewItemButton accessibilityLabel="Create Rex Request" onPress={onCreateRexRequest} />
          }
        />
      </DiscoverTopChrome>
    ),
    [
      activeTab,
      changeTab,
      categories,
      rexRequests.categoryFilter,
      rexRequests.toggleCategory,
      rexRequests.clearCategories,
      rexRequests.searchQuery,
      rexRequests.setSearchQuery,
      rexRequests.circleFilter,
      rexRequests.setCircleFilter,
      onCreateRexRequest,
    ],
  );

  const rexRequestListEmpty = useMemo(() => {
    if (rexRequests.feed.isError) {
      return (
        <QueryErrorState title="Couldn't load Rex Requests" onRetry={rexRequests.feed.refetch} />
      );
    }
    if (rexRequests.feed.isLoading) return <RexRequestFeedSkeleton />;
    return <RexRequestEmptyState onCreatePress={onCreateRexRequest} />;
  }, [
    rexRequests.feed.isError,
    rexRequests.feed.isLoading,
    rexRequests.feed.refetch,
    onCreateRexRequest,
  ]);

  const rexRequestListFooter = useMemo(() => {
    if (rexRequests.feed.isFetchNextPageError) {
      return (
        <QueryErrorState
          compact
          title="Couldn't load more"
          onRetry={rexRequests.feed.retryNextPage}
        />
      );
    }
    return <FeedFooterSpinner visible={rexRequests.feed.isFetchingNextPage} />;
  }, [
    rexRequests.feed.isFetchNextPageError,
    rexRequests.feed.retryNextPage,
    rexRequests.feed.isFetchingNextPage,
  ]);

  return (
    <View className="flex-1">
      {activeTab === DISCOVER_TAB.latestRex ? (
        <View className="flex-1">
          <FeedList
            ref={scroll.listRef}
            data={feedItems}
            keyExtractor={keyExtractor}
            getItemType={getItemType}
            renderItem={renderItem}
            onScroll={scroll.onScroll}
            refreshing={latestRexPull.refreshing}
            onRefresh={latestRexPull.onRefresh}
            onEndReached={feed.loadMore}
            onEndReachedThreshold={0.6}
            scrollEventThrottle={16}
            contentContainerStyle={contentContainerStyle}
            ListHeaderComponent={listHeader}
            ListEmptyComponent={listEmpty}
            ListFooterComponent={listFooter}
            drawDistance={500}
          />

          <ScrollTopButton visible={scroll.showScrollTop} onPress={scroll.scrollToTop} />
        </View>
      ) : null}

      {activeTab === DISCOVER_TAB.rexRequest ? (
        <View className="flex-1">
          <FeedList
            ref={rexRequestScroll.listRef}
            data={rexRequests.rows}
            keyExtractor={rexRequestKeyExtractor}
            renderItem={rexRequestRenderItem}
            onScroll={rexRequestScroll.onScroll}
            refreshing={rexRequestPull.refreshing}
            onRefresh={rexRequestPull.onRefresh}
            onEndReached={rexRequests.feed.loadMore}
            onEndReachedThreshold={0.6}
            scrollEventThrottle={16}
            contentContainerStyle={contentContainerStyle}
            ListHeaderComponent={rexRequestListHeader}
            ListEmptyComponent={rexRequestListEmpty}
            ListFooterComponent={rexRequestListFooter}
            drawDistance={500}
          />

          <ScrollTopButton
            visible={rexRequestScroll.showScrollTop}
            onPress={rexRequestScroll.scrollToTop}
          />
        </View>
      ) : null}

      {activeTab === DISCOVER_TAB.collections ? (
        <DiscoverCollectionsTab
          onOpenCollection={onOpenCollection}
          renderTopChrome={(controls) => (
            <DiscoverTopChrome activeTab={activeTab} onChangeTab={changeTab}>
              {controls}
            </DiscoverTopChrome>
          )}
        />
      ) : null}

      <AddToCollectionSheet
        open={!!save.saveTarget}
        onClose={save.close}
        rec={save.saveTarget}
        onCollectionCreated={save.notifyCollectionCreated}
      />
    </View>
  );
};

export default DiscoverPage;
