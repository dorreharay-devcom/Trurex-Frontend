import React, { useCallback, type ReactNode } from 'react';
import { ScrollView, Text, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import { webContainerStyle } from '~/shared/lib/ui/styles';

const NEAR_END_PX = 320;

type Props = {
  count: number;
  loading: boolean;
  isError: boolean;
  emptyLabel: string;
  errorTitle: string;
  fetchingNext: boolean;
  fetchNextError: boolean;
  onRetry: () => void;
  onLoadMore: () => void;
  skeleton: ReactNode;
  children: ReactNode;
};

function ProfileAllItemsShell({
  count,
  loading,
  isError,
  emptyLabel,
  errorTitle,
  fetchingNext,
  fetchNextError,
  onRetry,
  onLoadMore,
  skeleton,
  children,
}: Props) {
  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
      if (layoutMeasurement.height + contentOffset.y < contentSize.height - NEAR_END_PX) return;
      onLoadMore();
    },
    [onLoadMore],
  );

  return (
    <ScrollView
      className="min-h-0 flex-1"
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      onScroll={count > 0 ? onScroll : undefined}
      contentContainerStyle={webContainerStyle}
      contentContainerClassName="px-4 pb-16 pt-4"
    >
      {count > 0 ? (
        <>
          {children}
          <QueryListFooter loading={fetchingNext} isError={fetchNextError} onRetry={onLoadMore} />
        </>
      ) : loading ? (
        skeleton
      ) : isError ? (
        <QueryErrorState title={errorTitle} onRetry={onRetry} />
      ) : (
        <Text className="py-12 text-center text-sm text-muted-foreground">{emptyLabel}</Text>
      )}
    </ScrollView>
  );
}

export default ProfileAllItemsShell;
