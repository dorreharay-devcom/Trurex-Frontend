import React, { type ReactNode } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import CreateCollectionModal from '~/features/collections/ui/CreateCollectionModal';
import type { DiscoverCollectionRow } from '~/features/discover/api/types';
import { useDiscoverCollectionsGrid } from '~/features/discover/hooks/useDiscoverCollectionsGrid';
import CollectionsFeedEmptyState from '~/features/discover/ui/collections/CollectionsFeedEmptyState';
import ScrollTopButton from '~/features/discover/ui/feed/ScrollTopButton';
import WideCollectionCard from '~/features/collections/ui/WideCollectionCard';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { FAB_SCROLL_CLEARANCE } from '~/shared/config/layout';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';

const LOADING_CARD_COUNT = 3;

type Props = {
  onOpenCollection?: (collectionId: string) => void;
  renderTopChrome: (controls: ReactNode) => ReactNode;
};

function GridEmptyState({
  loading,
  isError,
  hasSearch,
  onRetry,
}: {
  loading: boolean;
  isError: boolean;
  hasSearch: boolean;
  onRetry: () => void;
}) {
  if (loading) {
    return (
      <View className="gap-3">
        {Array.from({ length: LOADING_CARD_COUNT }, (_, i) => (
          <Skeleton key={i} className="aspect-video w-full rounded-2xl bg-border/40" />
        ))}
      </View>
    );
  }
  if (isError) {
    return (
      <QueryErrorState
        title={hasSearch ? "Couldn't search" : "Couldn't load collections"}
        onRetry={onRetry}
      />
    );
  }
  return <CollectionsFeedEmptyState hasSearch={hasSearch} />;
}

const DiscoverCollectionsTab = ({ onOpenCollection, renderTopChrome }: Props) => {
  const grid = useDiscoverCollectionsGrid(onOpenCollection);
  const pull = usePullToRefresh(grid.feed.refresh);

  return (
    <View className="min-h-0 flex-1">
      <ScrollView
        ref={grid.scrollTop.scrollRef}
        className="min-h-0 flex-1"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={grid.onScroll}
        refreshControl={<RefreshControl refreshing={pull.refreshing} onRefresh={pull.onRefresh} />}
        contentContainerStyle={[webContainerStyle, { paddingBottom: FAB_SCROLL_CLEARANCE }]}
      >
        {renderTopChrome(
          <View style={{ paddingHorizontal: grid.gridPad }}>
            <TabSearchRow
              value={grid.searchQuery}
              onChangeText={grid.setSearchQuery}
              placeholder="Search collections"
              trailingSlot={
                <NewItemButton
                  accessibilityLabel="Create collection"
                  onPress={grid.openCreateCollection}
                />
              }
            />
          </View>,
        )}

        <View style={{ paddingHorizontal: grid.gridPad }}>
          <View className="w-full" onLayout={grid.onGridLayout}>
            {grid.hasItems ? (
              <>
                <View className="flex-row flex-wrap" style={{ gap: grid.gap }}>
                  {grid.feed.rows.map((item: DiscoverCollectionRow) => (
                    <View key={item.id} style={{ width: grid.cardWidth }}>
                      <WideCollectionCard
                        title={item.display_name}
                        rexCount={item.rex_count}
                        imagePath={item.cover_image_path ?? item.first_rex_photo_path}
                        saved={item.is_saved}
                        owner={{
                          name: item.owner_display_name || `@${item.owner_handle}`,
                          avatarUrl: item.owner_avatar_url,
                        }}
                        onPress={() => onOpenCollection?.(item.id)}
                      />
                    </View>
                  ))}
                </View>
                <QueryListFooter
                  loading={grid.feed.isFetchingNextPage}
                  isError={grid.feed.isFetchNextPageError}
                  onRetry={grid.feed.retryNextPage}
                />
              </>
            ) : (
              <GridEmptyState
                loading={grid.feed.isLoading}
                isError={grid.feed.isError}
                hasSearch={grid.searchQuery.trim().length > 0}
                onRetry={grid.feed.refetch}
              />
            )}
          </View>
        </View>

        <CreateCollectionModal
          open={grid.creatingCollection}
          onClose={grid.closeCreateCollection}
          onCreated={grid.onCollectionCreated}
        />
      </ScrollView>

      <ScrollTopButton
        visible={grid.scrollTop.showScrollTop}
        onPress={grid.scrollTop.scrollToTop}
      />
    </View>
  );
};

export default DiscoverCollectionsTab;
