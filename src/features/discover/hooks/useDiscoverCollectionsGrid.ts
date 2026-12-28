import { useCallback, useMemo, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { useWindowDimensions } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';
import { useDiscoverCollectionsFeed } from '~/features/discover/hooks/useDiscoverCollectionsFeed';
import { useScrollTop } from '~/features/discover/hooks/useScrollTop';
import type { DiscoverCollectionRow } from '~/features/discover/api/types';
import { DEFAULT_SEARCH_DEBOUNCE_MS, useDebouncedValue } from '~/shared/hooks/useDebouncedValue';

const GRID_PAD = 16;
const GRID_GAP = 12;
const TWO_COLUMN_MIN_WIDTH = 700;

function toGridRows<T>(items: readonly T[], columns: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / columns) }, (_, row) =>
    items.slice(row * columns, row * columns + columns),
  );
}

export function useDiscoverCollectionsGrid(onOpenCollection?: (collectionId: string) => void) {
  const queryClient = useQueryClient();
  const [creatingCollection, setCreatingCollection] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebouncedValue(searchQuery, DEFAULT_SEARCH_DEBOUNCE_MS);
  const feed = useDiscoverCollectionsFeed({ enabled: true, searchQuery: debouncedSearchQuery });
  const scrollTop = useScrollTop<DiscoverCollectionRow[]>();

  const { width: windowWidth } = useWindowDimensions();
  const [gridContentWidth, setGridContentWidth] = useState(() =>
    Math.max(windowWidth - GRID_PAD * 2, 1),
  );
  const numColumns = gridContentWidth >= TWO_COLUMN_MIN_WIDTH ? 2 : 1;
  const cardWidth = Math.floor((gridContentWidth - GRID_GAP * (numColumns - 1)) / numColumns);
  const gridRows = useMemo(() => toGridRows(feed.rows, numColumns), [feed.rows, numColumns]);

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

  return {
    searchQuery,
    setSearchQuery,
    feed,
    hasItems,
    gridRows,
    cardWidth,
    gap: GRID_GAP,
    onGridLayout,
    scrollTop,
    gridPad: GRID_PAD,
    creatingCollection,
    openCreateCollection,
    closeCreateCollection,
    onCollectionCreated,
  };
}

export type DiscoverCollectionsGridState = ReturnType<typeof useDiscoverCollectionsGrid>;
