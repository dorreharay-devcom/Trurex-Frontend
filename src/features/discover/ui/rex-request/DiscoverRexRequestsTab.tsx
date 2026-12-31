import React, { memo, useCallback } from 'react';
import { View } from 'react-native';
import type { ListRenderItem } from '@shopify/flash-list';
import type { DiscoverTab } from '~/features/discover/config/tabs';
import type { BrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import DiscoverFeedList from '~/features/discover/ui/DiscoverFeedList';
import RexRequestEmptyState from '~/features/discover/ui/rex-request/RexRequestEmptyState';
import RexRequestFeedSkeleton from '~/features/discover/ui/rex-request/RexRequestFeedSkeleton';
import RexRequestsListHeader from '~/features/discover/ui/rex-request/RexRequestsListHeader';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import { useRexRequestsFeedList } from '~/features/rex-requests/hooks/useRexRequestsFeedList';
import RexRequestCard from '~/features/rex-requests/ui/feed/RexRequestCard';
import { webCardStyle } from '~/shared/lib/ui/styles';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';

type Props = {
  filters: BrowseFilters;
  onChangeTab: (tab: DiscoverTab) => void;
  onCreateRexRequest?: () => void;
  onOpenRexRequest?: (requestId: string) => void;
};

type RexRequestFeedRowProps = {
  request: RexRequestRow;
  onOpen?: (requestId: string) => void;
};

const RexRequestFeedRow = memo(function RexRequestFeedRow({
  request,
  onOpen,
}: RexRequestFeedRowProps) {
  return (
    <View className="px-4 mb-4" style={webCardStyle}>
      <RexRequestCard request={request} onPress={() => onOpen?.(request.id)} />
    </View>
  );
});

type RexRequestsListEmptyProps = {
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
  onCreateRexRequest?: () => void;
};

function RexRequestsListEmpty({
  isError,
  isLoading,
  onRetry,
  onCreateRexRequest,
}: RexRequestsListEmptyProps) {
  if (isError) return <QueryErrorState title="Couldn't load Rex Requests" onRetry={onRetry} />;
  if (isLoading) return <RexRequestFeedSkeleton />;
  return <RexRequestEmptyState onCreatePress={onCreateRexRequest} />;
}

const keyExtractor = (item: RexRequestRow) => item.id;

const DiscoverRexRequestsTab = ({
  filters,
  onChangeTab,
  onCreateRexRequest,
  onOpenRexRequest,
}: Props) => {
  const feed = useRexRequestsFeedList(filters);

  const renderItem = useCallback<ListRenderItem<RexRequestRow>>(
    ({ item }) => <RexRequestFeedRow request={item} onOpen={onOpenRexRequest} />,
    [onOpenRexRequest],
  );

  return (
    <DiscoverFeedList
      data={feed.rows}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      refresh={feed.refresh}
      onEndReached={feed.loadMore}
      ListHeaderComponent={
        <RexRequestsListHeader
          filters={filters}
          onChangeTab={onChangeTab}
          onCreateRexRequest={onCreateRexRequest}
        />
      }
      ListEmptyComponent={
        <RexRequestsListEmpty
          isError={feed.isError}
          isLoading={feed.isLoading}
          onRetry={feed.refetch}
          onCreateRexRequest={onCreateRexRequest}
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
  );
};

export default DiscoverRexRequestsTab;
