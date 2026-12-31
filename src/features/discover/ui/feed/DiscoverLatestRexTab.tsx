import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import type { ListRenderItem } from '@shopify/flash-list';
import PeopleYouMayKnowSection from '~/features/circles/ui/people/PeopleYouMayKnowSection';
import AddToCollectionSheet from '~/features/collections/ui/AddToCollectionSheet';
import type { DiscoverTab } from '~/features/discover/config/tabs';
import type { BrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import { useLatestRexFeed } from '~/features/discover/hooks/useLatestRexFeed';
import { useSaveToCollection } from '~/features/discover/hooks/useSaveToCollection';
import type { SearchFiltersState } from '~/features/discover/hooks/useSearchFilters';
import type { DiscoverFeedItem } from '~/features/discover/lib/buildDiscoverFeedItems';
import DiscoverFeedList from '~/features/discover/ui/DiscoverFeedList';
import EmptyState from '~/features/discover/ui/feed/EmptyState';
import LatestRexListHeader from '~/features/discover/ui/feed/LatestRexListHeader';
import RecommendationCard from '~/features/discover/ui/feed/RecommendationCard';
import { webCardStyle } from '~/shared/lib/ui/styles';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';

type Props = {
  filters: BrowseFilters;
  searchFilters: SearchFiltersState;
  onChangeTab: (tab: DiscoverTab) => void;
  onRecommendationPress?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
  onUserPress?: (userId: string) => void;
  onCreateRex?: () => void;
};

type RecommendationFeedRowProps = {
  recommendation: Recommendation;
  onTap?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
  onSave: (rec: Recommendation) => void;
};

const RecommendationFeedRow = memo(function RecommendationFeedRow({
  recommendation,
  onTap,
  onSave,
}: RecommendationFeedRowProps) {
  return (
    <View className="px-4 mb-4" style={webCardStyle}>
      <RecommendationCard recommendation={recommendation} onTap={onTap} onSave={onSave} />
    </View>
  );
});

type LatestRexListEmptyProps = {
  isError: boolean;
  isSearching: boolean;
  isLoading: boolean;
  onRetry: () => void;
  onCreateRex?: () => void;
};

function LatestRexListEmpty({
  isError,
  isSearching,
  isLoading,
  onRetry,
  onCreateRex,
}: LatestRexListEmptyProps) {
  if (isError) {
    return (
      <QueryErrorState
        title={isSearching ? "Couldn't search" : "Couldn't load recommendations"}
        onRetry={onRetry}
      />
    );
  }
  return <EmptyState loading={isLoading} onCreateRex={onCreateRex} />;
}

const keyExtractor = (item: DiscoverFeedItem) => item.id;
const getItemType = (item: DiscoverFeedItem) => item.type;

const DiscoverLatestRexTab = ({
  filters,
  searchFilters,
  onChangeTab,
  onRecommendationPress,
  onUserPress,
  onCreateRex,
}: Props) => {
  const feed = useLatestRexFeed({ filters, searchFilters });
  const save = useSaveToCollection();

  const renderItem = useCallback<ListRenderItem<DiscoverFeedItem>>(
    ({ item }) =>
      item.type === 'people_suggestions' ? (
        <PeopleYouMayKnowSection enabled embedInFeed onUserPress={onUserPress} />
      ) : (
        <RecommendationFeedRow
          recommendation={item.recommendation}
          onTap={onRecommendationPress}
          onSave={save.openForRec}
        />
      ),
    [onRecommendationPress, onUserPress, save.openForRec],
  );

  return (
    <>
      <DiscoverFeedList
        data={feed.items}
        keyExtractor={keyExtractor}
        getItemType={getItemType}
        renderItem={renderItem}
        refresh={feed.refresh}
        onEndReached={feed.loadMore}
        ListHeaderComponent={
          <LatestRexListHeader
            filters={filters}
            searchFilters={searchFilters}
            isSearching={feed.isSearching}
            isLoading={feed.isLoading}
            onChangeTab={onChangeTab}
            onCreateRex={onCreateRex}
          />
        }
        ListEmptyComponent={
          <LatestRexListEmpty
            isError={feed.isError}
            isSearching={feed.isSearching}
            isLoading={feed.isLoading}
            onRetry={feed.refetch}
            onCreateRex={onCreateRex}
          />
        }
        ListFooterComponent={
          <QueryListFooter
            loading={feed.isFetchingNextPage}
            isError={feed.isFetchNextPageError}
            onRetry={feed.retryNextPage}
          />
        }
      />

      <AddToCollectionSheet
        open={!!save.saveTarget}
        onClose={save.close}
        rec={save.saveTarget}
        onCollectionCreated={save.notifyCollectionCreated}
      />
    </>
  );
};

export default DiscoverLatestRexTab;
