import { useCallback, useState } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDecay,
  withTiming,
} from 'react-native-reanimated';
import { VIEWER_SETTLE_TIMING } from '~/features/rex-detail/config/photoViewerMotion';
import {
  clampOffset,
  doubleTapZoom,
  isZoomedScale,
  pinchOffset,
  resistZoom,
  settledPinchZoom,
  zoomPanBounds,
} from '~/features/rex-detail/lib/photoViewer';
import type { ZoomState } from '~/features/rex-detail/types/photoViewer';

const DOUBLE_TAP_MAX_DELAY_MS = 250;

type Params = {
  width: number;
  photoTop: number;
  photoHeight: number;
  aspectRatio: number | undefined;
};

export function usePhotoZoom({ width, photoTop, photoHeight, aspectRatio }: Params) {
  const [isZoomed, setIsZoomed] = useState(false);
  const scale = useSharedValue(1);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);
  const start = useSharedValue<ZoomState>({ scale: 1, x: 0, y: 0 });
  const startFocal = useSharedValue({ x: 0, y: 0 });
  const area = { width, height: photoHeight };
  const centerX = width / 2;
  const centerY = photoTop + photoHeight / 2;

  const settle = (target: ZoomState) => {
    'worklet';
    scale.value = withTiming(target.scale, VIEWER_SETTLE_TIMING);
    offsetX.value = withTiming(target.x, VIEWER_SETTLE_TIMING);
    offsetY.value = withTiming(target.y, VIEWER_SETTLE_TIMING);
    runOnJS(setIsZoomed)(isZoomedScale(target.scale));
  };

  const resetZoom = useCallback(() => {
    scale.value = withTiming(1, VIEWER_SETTLE_TIMING);
    offsetX.value = withTiming(0, VIEWER_SETTLE_TIMING);
    offsetY.value = withTiming(0, VIEWER_SETTLE_TIMING);
    setIsZoomed(false);
  }, [scale, offsetX, offsetY]);

  const pinch = Gesture.Pinch()
    .onStart((e) => {
      start.value = { scale: scale.value, x: offsetX.value, y: offsetY.value };
      startFocal.value = { x: e.focalX - centerX, y: e.focalY - centerY };
    })
    .onUpdate((e) => {
      const next = resistZoom(start.value.scale * e.scale);
      scale.value = next;
      offsetX.value = pinchOffset({
        focal: e.focalX - centerX,
        startFocal: startFocal.value.x,
        startOffset: start.value.x,
        startScale: start.value.scale,
        scale: next,
      });
      offsetY.value = pinchOffset({
        focal: e.focalY - centerY,
        startFocal: startFocal.value.y,
        startOffset: start.value.y,
        startScale: start.value.scale,
        scale: next,
      });
    })
    .onEnd(() => {
      settle(
        settledPinchZoom(
          { scale: scale.value, x: offsetX.value, y: offsetY.value },
          area,
          aspectRatio,
        ),
      );
    });

  const pan = Gesture.Pan()
    .enabled(isZoomed)
    .maxPointers(1)
    .onStart(() => {
      start.value = { scale: scale.value, x: offsetX.value, y: offsetY.value };
    })
    .onUpdate((e) => {
      const bounds = zoomPanBounds(area, aspectRatio, scale.value);
      offsetX.value = clampOffset(start.value.x + e.translationX, bounds.x);
      offsetY.value = clampOffset(start.value.y + e.translationY, bounds.y);
    })
    .onEnd((e) => {
      const bounds = zoomPanBounds(area, aspectRatio, scale.value);
      offsetX.value = withDecay({ velocity: e.velocityX, clamp: [-bounds.x, bounds.x] });
      offsetY.value = withDecay({ velocity: e.velocityY, clamp: [-bounds.y, bounds.y] });
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDelay(DOUBLE_TAP_MAX_DELAY_MS)
    .onEnd((e, success) => {
      if (!success) return;
      settle(doubleTapZoom(scale.value, { x: e.x - centerX, y: e.y - centerY }, area, aspectRatio));
    });

  const zoomStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: offsetX.value },
      { translateY: offsetY.value },
      { scale: scale.value },
    ],
  }));

  return { isZoomed, pinch, pan, doubleTap, zoomStyle, resetZoom };
}
