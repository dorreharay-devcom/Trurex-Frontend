import { useCallback, useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useWindowDimensions } from 'react-native';
import { useDiscoverCollectionsFeed } from '~/features/discover/hooks/useDiscoverCollectionsFeed';
import { DEFAULT_SEARCH_DEBOUNCE_MS, useDebouncedValue } from '~/shared/hooks/useDebouncedValue';

const GRID_PAD = 16;
const GRID_GAP = 12;
const TWO_COLUMN_MIN_WIDTH = 700;
const NEAR_END_PX = 320;

export function useDiscoverCollectionsGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebouncedValue(searchQuery, DEFAULT_SEARCH_DEBOUNCE_MS);
  const feed = useDiscoverCollectionsFeed({ enabled: true, searchQuery: debouncedSearchQuery });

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

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!hasItems) return;
      const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
      if (layoutMeasurement.height + contentOffset.y < contentSize.height - NEAR_END_PX) return;
      feed.loadMore();
    },
    [hasItems, feed],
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
    gridPad: GRID_PAD,
  };
}

export type DiscoverCollectionsGridState = ReturnType<typeof useDiscoverCollectionsGrid>;
