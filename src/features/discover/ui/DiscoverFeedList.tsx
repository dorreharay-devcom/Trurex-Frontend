import React from 'react';
import { View } from 'react-native';
import type { FlashListProps } from '@shopify/flash-list';
import { useScrollTop } from '~/features/discover/hooks/useScrollTop';
import ScrollTopButton from '~/features/discover/ui/feed/ScrollTopButton';
import { FAB_SCROLL_CLEARANCE } from '~/shared/config/layout';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { FeedList } from '~/shared/ui/layout/FeedList';

const CONTENT_CONTAINER_STYLE = [webContainerStyle, { paddingBottom: FAB_SCROLL_CLEARANCE }];

type Props<T> = Pick<
  FlashListProps<T>,
  | 'data'
  | 'keyExtractor'
  | 'getItemType'
  | 'renderItem'
  | 'onEndReached'
  | 'ListHeaderComponent'
  | 'ListEmptyComponent'
  | 'ListFooterComponent'
> & {
  refresh: () => Promise<unknown>;
};

function DiscoverFeedList<T>({ refresh, ...listProps }: Props<T>) {
  const scrollTop = useScrollTop<T>();
  const pull = usePullToRefresh(refresh);

  return (
    <View className="flex-1">
      <FeedList
        {...listProps}
        ref={scrollTop.listRef}
        onScroll={scrollTop.onScroll}
        scrollEventThrottle={16}
        refreshing={pull.refreshing}
        onRefresh={pull.onRefresh}
        onEndReachedThreshold={0.6}
        contentContainerStyle={CONTENT_CONTAINER_STYLE}
        drawDistance={500}
      />

      <ScrollTopButton visible={scrollTop.showScrollTop} onPress={scrollTop.scrollToTop} />
    </View>
  );
}

export default DiscoverFeedList;
