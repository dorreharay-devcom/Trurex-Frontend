import { useCallback, useRef, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';
import type { FlashListRef } from '@shopify/flash-list';

const SCROLL_TOP_THRESHOLD = 600;

function useScrollTopVisibility() {
  const offsetRef = useRef(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    offsetRef.current = offsetY;
    const shouldShow = offsetY > SCROLL_TOP_THRESHOLD;
    setShowScrollTop((visible) => (visible === shouldShow ? visible : shouldShow));
  }, []);

  const hideScrollTop = useCallback(() => setShowScrollTop(false), []);

  return { offsetRef, showScrollTop, onScroll, hideScrollTop };
}

export function useScrollTop<Item>() {
  const listRef = useRef<FlashListRef<Item>>(null);
  const visibility = useScrollTopVisibility();

  const scrollToTop = useCallback(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  }, []);

  return { listRef, ...visibility, scrollToTop };
}

export function useScrollViewTop() {
  const scrollRef = useRef<ScrollView>(null);
  const visibility = useScrollTopVisibility();

  const scrollToTop = useCallback(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, []);

  return { scrollRef, ...visibility, scrollToTop };
}
