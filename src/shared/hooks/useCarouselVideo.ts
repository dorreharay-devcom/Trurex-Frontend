import { useCallback, useEffect, useRef, useState } from 'react';
import { useEvent } from 'expo';
import { useVideoPlayer, type VideoView } from 'expo-video';
import { REX_VIDEOS_BUCKET } from '~/shared/config/app';
import { useSignedStorageUrl } from '~/shared/hooks/useSignedStorageUrl';
import { isWeb } from '~/shared/lib/ui/platform';

export type CarouselVideo = ReturnType<typeof useCarouselVideo>;

export function useCarouselVideo(path: string | null) {
  const { uri, failed } = useSignedStorageUrl(REX_VIDEOS_BUCKET, path ?? '');
  const source = path ? uri : null;
  const viewRef = useRef<VideoView>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const player = useVideoPlayer(source, (instance) => {
    instance.loop = true;
    instance.muted = isWeb;
  });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const { muted } = useEvent(player, 'mutedChange', { muted: player.muted });

  useEffect(() => {
    if (source) player.play();
  }, [player, source]);

  const togglePlayback = useCallback(() => {
    if (isPlaying) player.pause();
    else player.play();
  }, [player, isPlaying]);

  const toggleMuted = useCallback(() => {
    player.muted = !muted;
  }, [player, muted]);

  const enterFullscreen = useCallback(() => {
    void viewRef.current?.enterFullscreen();
  }, []);

  return {
    path,
    ready: Boolean(source),
    failed,
    player,
    viewRef,
    isPlaying,
    muted,
    fullscreen,
    togglePlayback,
    toggleMuted,
    enterFullscreen,
    onFullscreenEnter: () => setFullscreen(true),
    onFullscreenExit: () => setFullscreen(false),
  };
}
