import React, { useMemo, useState } from 'react';
import { View, FlatList, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { VideoBadge } from '~/shared/ui/media/VideoBadge';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { CREATE_REC_MODAL_MAX_W } from '~/features/rex-create/config/layout';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useInfiniteHorizontalCarousel } from '~/features/rex-detail/hooks/useInfiniteHorizontalCarousel';
import { rexMediaItemsKey, rexMediaPreviewPath } from '~/shared/lib/media/rexMedia';
import { cn } from '~/shared/lib/ui/styles';
import type { RexMediaItem } from '~/shared/types/rexMedia';
import CarouselArrows from './common/CarouselArrows';
import CarouselDots from './common/CarouselDots';
import PhotoTapTarget from './common/PhotoTapTarget';
import InlineVideoPlayer from './common/InlineVideoPlayer';

const ASPECT = 16 / 9;
const HERO_H_PAD = 40;
const VIDEO_BADGE_PX = 52;

type SlideProps = {
  item: RexMediaItem;
  index: number;
  label: string;
  playing: boolean;
  onPhotoPress?: (index: number) => void;
  onPlay: (index: number) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function MediaSlide({
  item,
  index,
  label,
  playing,
  onPhotoPress,
  onPlay,
  className,
  style,
}: SlideProps) {
  const isVideo = item.kind === 'video';
  if (isVideo && playing) {
    return (
      <View className={className} style={style}>
        <InlineVideoPlayer path={item.path} accessibilityLabel={label} />
      </View>
    );
  }
  return (
    <PhotoTapTarget
      index={index}
      onPress={isVideo ? onPlay : onPhotoPress}
      accessibilityLabel={isVideo ? `${label}, video` : label}
      accessibilityHint={isVideo ? 'Plays the video' : undefined}
      className={className}
      style={style}
    >
      <SignedStorageImage
        bucket={REX_IMAGES_BUCKET}
        storagePath={rexMediaPreviewPath(item)}
        className="h-full w-full"
        contentFit="cover"
        skeletonUntilLoaded
        accessibilityLabel={label}
      />
      {isVideo ? <VideoBadge size={VIDEO_BADGE_PX} /> : null}
    </PhotoTapTarget>
  );
}

type Props = {
  items: RexMediaItem[];
  className?: string;
  accessibilityLabelBase?: string;
  onItemPress?: (index: number) => void;
};

function RexMediaCarousel({
  items,
  className,
  accessibilityLabelBase = 'Photo',
  onItemPress,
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

  if (items.length === 0) {
    return (
      <View
        className={cn('w-full overflow-hidden rounded-xl', className)}
        style={{ aspectRatio: ASPECT }}
        accessibilityLabel="No photos"
        accessibilityRole="image"
      >
        <Skeleton className="h-full w-full rounded-xl bg-muted/40" />
      </View>
    );
  }

  if (items.length === 1) {
    return (
      <MediaSlide
        item={items[0]!}
        index={0}
        label={accessibilityLabelBase}
        playing={playingIndex === 0}
        onPhotoPress={onItemPress}
        onPlay={setPlayingIndex}
        className={cn('w-full overflow-hidden rounded-xl', className)}
        style={{ aspectRatio: ASPECT }}
      />
    );
  }

  const itemH = itemWidth / ASPECT;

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
          keyExtractor={(_, i) => `img-${i}`}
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
                playing={!isClone && itemIndex === playingIndex && itemIndex === realIndex}
                onPhotoPress={onItemPress}
                onPlay={setPlayingIndex}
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
    </View>
  );
}

export default RexMediaCarousel;
