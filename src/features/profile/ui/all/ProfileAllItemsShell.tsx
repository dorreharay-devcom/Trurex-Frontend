import React, { useCallback, useMemo, useState, type ReactNode } from 'react';
import { Text, View, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { FlashList, type ListRenderItem } from '@shopify/flash-list';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import { responsiveGridLayout } from '~/shared/ui/layout/ResponsiveGrid';
import { chunk } from '~/shared/lib/data/chunk';
import { webContainerStyle } from '~/shared/lib/ui/styles';

const PAGE_PADDING = 16;
const LIST_GAP = 12;

export type ProfileAllItemsLayout = 'grid' | 'list';

type Props<Item> = {
  items: readonly Item[];
  keyOf: (item: Item) => string;
  layout: ProfileAllItemsLayout;
  renderItem: (item: Item, cellWidth: number) => ReactNode;
  loading: boolean;
  isError: boolean;
  emptyLabel: string;
  errorTitle: string;
  fetchingNext: boolean;
  fetchNextError: boolean;
  onRetry: () => void;
  onLoadMore: () => void;
  skeleton: ReactNode;
};

function EmptyContent({
  loading,
  isError,
  emptyLabel,
  errorTitle,
  onRetry,
  skeleton,
}: Pick<
  Props<unknown>,
  'loading' | 'isError' | 'emptyLabel' | 'errorTitle' | 'onRetry' | 'skeleton'
>) {
  if (loading) return <>{skeleton}</>;
  if (isError) return <QueryErrorState title={errorTitle} onRetry={onRetry} />;
  return <Text className="py-12 text-center text-sm text-muted-foreground">{emptyLabel}</Text>;
}

function ProfileAllItemsShell<Item>({
  items,
  keyOf,
  layout,
  renderItem,
  loading,
  isError,
  emptyLabel,
  errorTitle,
  fetchingNext,
  fetchNextError,
  onRetry,
  onLoadMore,
  skeleton,
}: Props<Item>) {
  const { width: windowWidth } = useWindowDimensions();
  const [contentWidth, setContentWidth] = useState(() =>
    Math.max(windowWidth - PAGE_PADDING * 2, 1),
  );
  const grid = responsiveGridLayout(contentWidth);
  const columns = layout === 'grid' ? grid.numColumns : 1;
  const rows = useMemo(() => chunk(items, columns), [items, columns]);

  const onContentLayout = useCallback((event: LayoutChangeEvent) => {
    setContentWidth(Math.max(Math.floor(event.nativeEvent.layout.width), 1));
  }, []);

  const keyExtractor = useCallback((row: Item[]) => row.map(keyOf).join(':'), [keyOf]);

  const renderRow = useCallback<ListRenderItem<Item[]>>(
    ({ item: row, index }) => (
      <View onLayout={index === 0 ? onContentLayout : undefined}>
        {layout === 'grid' ? (
          <View className="flex-row" style={{ marginHorizontal: -grid.gap / 2 }}>
            {row.map((item) => (
              <View
                key={keyOf(item)}
                style={{
                  width: `${100 / columns}%`,
                  paddingHorizontal: grid.gap / 2,
                  marginBottom: grid.gap,
                }}
              >
                {renderItem(item, grid.cellWidth)}
              </View>
            ))}
          </View>
        ) : (
          <View style={{ marginBottom: LIST_GAP }}>
            {row.map((item) => (
              <React.Fragment key={keyOf(item)}>{renderItem(item, contentWidth)}</React.Fragment>
            ))}
          </View>
        )}
      </View>
    ),
    [columns, contentWidth, grid.cellWidth, grid.gap, keyOf, layout, onContentLayout, renderItem],
  );

  return (
    <View className="min-h-0 flex-1">
      <FlashList
        data={rows}
        keyExtractor={keyExtractor}
        renderItem={renderRow}
        showsVerticalScrollIndicator={false}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.6}
        contentContainerStyle={[
          webContainerStyle,
          { paddingHorizontal: PAGE_PADDING, paddingTop: PAGE_PADDING, paddingBottom: 64 },
        ]}
        ListEmptyComponent={
          <View onLayout={onContentLayout}>
            <EmptyContent
              loading={loading}
              isError={isError}
              emptyLabel={emptyLabel}
              errorTitle={errorTitle}
              onRetry={onRetry}
              skeleton={skeleton}
            />
          </View>
        }
        ListFooterComponent={
          items.length > 0 ? (
            <QueryListFooter loading={fetchingNext} isError={fetchNextError} onRetry={onLoadMore} />
          ) : null
        }
        drawDistance={500}
      />
    </View>
  );
}

export default ProfileAllItemsShell;
