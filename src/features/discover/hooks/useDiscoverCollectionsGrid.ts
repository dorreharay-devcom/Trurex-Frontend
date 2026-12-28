import { useCallback, useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useWindowDimensions } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';
import { useDiscoverCollectionsFeed } from '~/features/discover/hooks/useDiscoverCollectionsFeed';
import { useScrollViewTop } from '~/features/discover/hooks/useScrollTop';
import { DEFAULT_SEARCH_DEBOUNCE_MS, useDebouncedValue } from '~/shared/hooks/useDebouncedValue';

const GRID_PAD = 16;
const GRID_GAP = 12;
const TWO_COLUMN_MIN_WIDTH = 700;
const NEAR_END_PX = 320;

export function useDiscoverCollectionsGrid(onOpenCollection?: (collectionId: string) => void) {
  const queryClient = useQueryClient();
  const [creatingCollection, setCreatingCollection] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebouncedValue(searchQuery, DEFAULT_SEARCH_DEBOUNCE_MS);
  const feed = useDiscoverCollectionsFeed({ enabled: true, searchQuery: debouncedSearchQuery });
  const scrollTop = useScrollViewTop();
  const { onScroll: trackScrollTop } = scrollTop;

  const { width: windowWidth } = useWindowDimensions();
  const [gridContentWidth, setGridContentWidth] = useState(() =>
    Math.max(windowWidth - GRID_PAD * 2, 1),
  );
  const numColumns = gridContentWidth >= TWO_COLUMN_MIN_WIDTH ? 2 : 1;
  const cardWidth = Math.floor((gridContentWidth - GRID_GAP * (numColumns - 1)) / numColumns);

  const onGridLayout = useCallback((event: LayoutChangeEvent) => {
    const next = Math.floor(event.nativeEvent.layout.width);
    if (next <= 0) return;
    setGridContentWidth((prev) => (prev === next ? prev : next));
  }, []);

  const hasItems = feed.rows.length > 0;

  const openCreateCollection = useCallback(() => setCreatingCollection(true), []);
  const closeCreateCollection = useCallback(() => setCreatingCollection(false), []);
  const onCollectionCreated = useCallback(
    (collectionId: string) => {
      setCreatingCollection(false);
      void queryClient.invalidateQueries({ queryKey: [...COLLECTIONS_QUERY_KEYS.myCollections] });
      void queryClient.invalidateQueries({ queryKey: [...REX_QUERY_KEYS.discoverCollectionsFeed] });
      onOpenCollection?.(collectionId);
    },
    [queryClient, onOpenCollection],
  );

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      trackScrollTop(event);
      if (!hasItems) return;
      const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
      if (layoutMeasurement.height + contentOffset.y < contentSize.height - NEAR_END_PX) return;
      feed.loadMore();
    },
    [hasItems, feed, trackScrollTop],
  );

  return {
    searchQuery,
    setSearchQuery,
    feed,
    hasItems,
    cardWidth,
    gap: GRID_GAP,
    onGridLayout,
    onScroll,
    scrollTop,
    gridPad: GRID_PAD,
    creatingCollection,
    openCreateCollection,
    closeCreateCollection,
    onCollectionCreated,
  };
}

export type DiscoverCollectionsGridState = ReturnType<typeof useDiscoverCollectionsGrid>;
