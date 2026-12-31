import React, { useMemo, useState, type ReactNode } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { CREATE_REC_MODAL_MAX_W } from '~/features/rex-create/config/layout';
import { useInfiniteHorizontalCarousel } from '~/features/rex-detail/hooks/useInfiniteHorizontalCarousel';
import { useCarouselVideo } from '~/features/rex-detail/hooks/useCarouselVideo';
import { soleItem } from '~/shared/lib/data/soleItem';
import { rexMediaItemsKey } from '~/shared/lib/media/rexMedia';
import { cn } from '~/shared/lib/ui/styles';
import type { RexMediaItem } from '~/shared/types/rexMedia';
import CarouselArrows from './common/CarouselArrows';
import CarouselDots from './common/CarouselDots';
import CarouselVideoControls from './common/CarouselVideoControls';
import MediaSlide from './common/MediaSlide';

const DEFAULT_ASPECT = 16 / 9;
const HERO_H_PAD = 40;

const keyExtractor = (_: RexMediaItem, index: number) => `img-${index}`;

type Props = {
  items: RexMediaItem[];
  className?: string;
  accessibilityLabelBase?: string;
  onItemPress?: (index: number) => void;
  aspect?: number;
  photoFallback?: ReactNode;
};

function RexMediaCarousel({
  items,
  className,
  accessibilityLabelBase = 'Photo',
  onItemPress,
  aspect = DEFAULT_ASPECT,
  photoFallback,
}: Props) {
  const { width: winW } = useWindowDimensions();
  const [measuredW, setMeasuredW] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const itemWidth = useMemo(() => {
    if (measuredW > 0) return measuredW;
    return Math.max(1, Math.min(winW, CREATE_REC_MODAL_MAX_W) - HERO_H_PAD);
  }, [measuredW, winW]);

  const {
    listRef,
    listData,
    isInfinite,
    count,
    realIndex,
    onScroll,
    onMomentumScrollEnd,
    onListContentSizeChange,
    getItemLayout,
    goToReal,
    listIndexToReal,
  } = useInfiniteHorizontalCarousel({ items, itemWidth, getItemsKey: rexMediaItemsKey });

  const activeItem = playingIndex === realIndex ? items[realIndex] : undefined;
  const video = useCarouselVideo(activeItem?.kind === 'video' ? activeItem.path : null);
  const controls = video.ready ? <CarouselVideoControls video={video} /> : null;

  if (items.length === 0) {
    return (
      <View
        className={cn('w-full overflow-hidden rounded-xl', className)}
        style={{ aspectRatio: aspect }}
        accessibilityLabel="No photos"
        accessibilityRole="image"
      >
        <Skeleton className="h-full w-full rounded-xl bg-muted/40" />
      </View>
    );
  }

  const onlyItem = soleItem(items);
  if (onlyItem) {
    return (
      <View className={cn('relative w-full overflow-hidden rounded-xl', className)}>
        <MediaSlide
          item={onlyItem}
          index={0}
          label={accessibilityLabelBase}
          video={video.path ? video : null}
          onPhotoPress={onItemPress}
          onPlay={setPlayingIndex}
          photoFallback={photoFallback}
          className="w-full"
          style={{ aspectRatio: aspect }}
        />
        {controls}
      </View>
    );
  }

  const itemH = itemWidth / aspect;

  return (
    <View
      className={cn('relative w-full', className)}
      onLayout={(e) => {
        const w = e.nativeEvent.layout.width;
        if (w > 0) setMeasuredW(w);
      }}
    >
      <View className="overflow-hidden rounded-xl">
        <FlatList
          ref={listRef}
          data={listData}
          keyExtractor={keyExtractor}
          style={{ width: '100%', height: itemH }}
          horizontal
          nestedScrollEnabled
          pagingEnabled
          removeClippedSubviews={false}
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          getItemLayout={getItemLayout}
          onContentSizeChange={onListContentSizeChange}
          onScroll={onScroll}
          scrollEventThrottle={16}
          onMomentumScrollEnd={onMomentumScrollEnd}
          renderItem={({ item, index }) => {
            const itemIndex = isInfinite ? listIndexToReal(index) : index;
            const isClone = isInfinite && (index === 0 || index === listData.length - 1);
            return (
              <MediaSlide
                item={item}
                index={itemIndex}
                label={`${accessibilityLabelBase} ${itemIndex + 1} of ${count}`}
                video={!isClone && itemIndex === realIndex && video.path ? video : null}
                onPhotoPress={onItemPress}
                onPlay={setPlayingIndex}
                photoFallback={photoFallback}
                className="overflow-hidden"
                style={{ width: itemWidth, height: itemH }}
              />
            );
          }}
        />
      </View>

      <CarouselArrows
        onPrev={() => goToReal(realIndex - 1)}
        onNext={() => goToReal(realIndex + 1)}
      />
      <CarouselDots count={count} activeIndex={realIndex} onSelect={goToReal} />
      {controls}
    </View>
  );
}

export default RexMediaCarousel;
