import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { VideoView } from 'expo-video';
import type { CarouselVideo } from '~/shared/hooks/useCarouselVideo';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { rexMediaPreviewPath } from '~/shared/lib/media/rexMedia';
import { cn } from '~/shared/lib/ui/styles';
import type { RexMediaItem } from '~/shared/types/rexMedia';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import PhotoTapTarget from './PhotoTapTarget';
import VideoStatus from './VideoStatus';

type Props = {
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
}: Props) {
  const isVideo = item.kind === 'video';
  if (isVideo && video?.ready) {
    const { viewRef, ...playback } = video;
    return (
      <Pressable
        onPress={playback.togglePlayback}
        className={cn('bg-black', className)}
        style={style}
        accessibilityRole="button"
        accessibilityLabel={playback.isPlaying ? `Pause ${label}` : `Play ${label}`}
      >
        <VideoView
          ref={viewRef}
          player={playback.player}
          style={styles.fill}
          contentFit="contain"
          nativeControls={playback.fullscreen}
          allowsFullscreen
          onFullscreenEnter={playback.onFullscreenEnter}
          onFullscreenExit={playback.onFullscreenExit}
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

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
});

export default MediaSlide;
