import React from 'react';
import { View } from 'react-native';
import type { FlashListProps } from '@shopify/flash-list';
import { useScrollTop } from '~/features/discover/hooks/useScrollTop';
import ScrollTopButton from '~/features/discover/ui/feed/ScrollTopButton';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';
import { tabScrollContentStyle } from '~/shared/lib/ui/styles';
import { FeedList } from '~/shared/ui/layout/FeedList';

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
  const { listRef, ...scrollTop } = useScrollTop<T>();
  const pull = usePullToRefresh(refresh);

  return (
    <View className="flex-1">
      <FeedList
        {...listProps}
        ref={listRef}
        onScroll={scrollTop.onScroll}
        scrollEventThrottle={16}
        refreshing={pull.refreshing}
        onRefresh={pull.onRefresh}
        onEndReachedThreshold={0.6}
        contentContainerStyle={tabScrollContentStyle}
        drawDistance={500}
      />

      <ScrollTopButton visible={scrollTop.showScrollTop} onPress={scrollTop.scrollToTop} />
    </View>
  );
}

export default DiscoverFeedList;
