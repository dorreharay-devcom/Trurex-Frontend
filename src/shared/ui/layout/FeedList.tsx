import React, { type Ref } from 'react';
import { FlashList, type FlashListProps, type FlashListRef } from '@shopify/flash-list';

const MAINTAIN_POSITION_DISABLED = { disabled: true } as const;

type FeedListProps<T> = Omit<
  FlashListProps<T>,
  'horizontal' | 'maintainVisibleContentPosition' | 'showsVerticalScrollIndicator'
> & {
  ref?: Ref<FlashListRef<T>>;
};

export function FeedList<T>(props: FeedListProps<T>) {
  return (
    <FlashList
      {...props}
      showsVerticalScrollIndicator={false}
      maintainVisibleContentPosition={MAINTAIN_POSITION_DISABLED}
    />
  );
}
