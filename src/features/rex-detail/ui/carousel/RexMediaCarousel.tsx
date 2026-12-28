import React, { useMemo, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { VideoView } from 'expo-video';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { VideoBadge } from '~/shared/ui/media/VideoBadge';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { CREATE_REC_MODAL_MAX_W } from '~/features/rex-create/config/layout';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useInfiniteHorizontalCarousel } from '~/features/rex-detail/hooks/useInfiniteHorizontalCarousel';
import { useCarouselVideo, type CarouselVideo } from '~/features/rex-detail/hooks/useCarouselVideo';
import { Theme } from '~/shared/theme/Theme';
import { rexMediaItemsKey, rexMediaPreviewPath } from '~/shared/lib/media/rexMedia';
import { cn } from '~/shared/lib/ui/styles';
import type { RexMediaItem } from '~/shared/types/rexMedia';
import CarouselArrows from './common/CarouselArrows';
import CarouselDots from './common/CarouselDots';
import PhotoTapTarget from './common/PhotoTapTarget';
import CarouselVideoControls from './common/CarouselVideoControls';

const DEFAULT_ASPECT = 16 / 9;
export const REX_HERO_ASPECT = 4 / 3;
const HERO_H_PAD = 40;
const VIDEO_BADGE_PX = 52;

type VideoStatusProps = {
  video: CarouselVideo | null;
};

function VideoStatus({ video }: VideoStatusProps) {
  if (video?.failed) {
    return (
      <View className="absolute inset-0 items-center justify-center bg-black/50">
        <Text className="px-6 text-center text-sm text-white">
          This video couldn&apos;t be loaded. Try again later.
        </Text>
      </View>
    );
  }
  if (video) {
    return (
      <View className="absolute inset-0 items-center justify-center bg-black/30">
        <ActivityIndicator color={Theme.colors.white} />
      </View>
    );
  }
  return <VideoBadge size={VIDEO_BADGE_PX} />;
}

type SlideProps = {
  item: RexMediaItem;
  index: number;
  label: string;
  video: CarouselVideo | null;
  onPhotoPress?: (index: number) => void;
  onPlay: (index: number) => void;
  photoFallback?: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function MediaSlide({
  item,
  index,
  label,
  video,
  onPhotoPress,
  onPlay,
  photoFallback,
  className,
  style,
}: SlideProps) {
  const isVideo = item.kind === 'video';
  if (isVideo && video?.ready) {
    return (
      <Pressable
        onPress={video.togglePlayback}
        className={cn('bg-black', className)}
        style={style}
        accessibilityRole="button"
        accessibilityLabel={video.isPlaying ? `Pause ${label}` : `Play ${label}`}
      >
        <VideoView
          ref={video.viewRef}
          player={video.player}
          style={styles.fill}
          contentFit="contain"
          nativeControls={video.fullscreen}
          allowsFullscreen
          onFullscreenEnter={video.onFullscreenEnter}
          onFullscreenExit={video.onFullscreenExit}
        />
      </Pressable>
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
        fallback={photoFallback}
      />
      {isVideo ? <VideoStatus video={video} /> : null}
    </PhotoTapTarget>
  );
}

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

  if (items.length === 1) {
    return (
      <View className={cn('relative w-full overflow-hidden rounded-xl', className)}>
        <MediaSlide
          item={items[0]!}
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

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
});

export default RexMediaCarousel;
