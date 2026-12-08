import { useCallback, useState } from 'react';
import { useWindowDimensions, type AccessibilityActionEvent } from 'react-native';
import { Gesture } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { VIEWER_SETTLE_TIMING } from '~/features/rex-detail/config/photoViewerMotion';
import { isWeb } from '~/shared/lib/ui/platform';
import {
  clampPhotoIndex,
  isOutsidePhoto,
  resistOverscroll,
  swipeTargetIndex,
  viewerPhotoArea,
} from '~/features/rex-detail/lib/photoViewer';
import type { PhotoStep } from '~/features/rex-detail/types/photoViewer';
import { usePhotoZoom } from './usePhotoZoom';

const PAN_ACTIVATION_PX = 12;
const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 900;
const CHROME_FADE_DISTANCE = 80;
const BACKDROP_FADE_DISTANCE = 320;
const BACKDROP_MIN_OPACITY = 0.3;
const ZOOM_ENABLED = !isWeb;

type Params = {
  count: number;
  initialIndex: number;
  onClose: () => void;
};

export function usePhotoViewer({ count, initialIndex, onClose }: Params) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const photoArea = viewerPhotoArea({ width, height }, insets);
  const [index, setIndex] = useState(() => clampPhotoIndex(initialIndex, count));
  const [aspectRatios, setAspectRatios] = useState<Record<number, number>>({});
  const progress = useSharedValue(index);
  const swipeStart = useSharedValue(index);
  const dragY = useSharedValue(0);
  const maxIndex = count - 1;
  const { isZoomed, pinch, pan, doubleTap, zoomStyle, resetZoom } = usePhotoZoom({
    width,
    photoTop: photoArea.top,
    photoHeight: photoArea.height,
    aspectRatio: aspectRatios[index],
  });

  const goTo = useCallback(
    (target: number) => {
      const next = clampPhotoIndex(target, count);
      resetZoom();
      progress.value = withTiming(next, VIEWER_SETTLE_TIMING);
      setIndex(next);
    },
    [count, progress, resetZoom],
  );

  const goBy = useCallback((step: PhotoStep) => goTo(index + step), [goTo, index]);

  const settleSwipe = useCallback(
    (from: number, translationX: number, velocityX: number) => {
      goTo(swipeTargetIndex({ index: from, count, translationX, velocityX, width }));
    },
    [goTo, count, width],
  );

  const closeOnOutsideTap = useCallback(
    (x: number, y: number) => {
      const point = { x, y: y - photoArea.top };
      const area = { width, height: photoArea.height };
      if (isOutsidePhoto(point, area, aspectRatios[index])) onClose();
    },
    [aspectRatios, index, width, photoArea.top, photoArea.height, onClose],
  );

  const recordAspectRatio = useCallback((photoIndex: number, ratio: number) => {
    setAspectRatios((current) => ({ ...current, [photoIndex]: ratio }));
  }, []);

  const onAccessibilityAction = useCallback(
    (event: AccessibilityActionEvent) => {
      goBy(event.nativeEvent.actionName === 'increment' ? 1 : -1);
    },
    [goBy],
  );

  const swipe = Gesture.Pan()
    .enabled(!isZoomed)
    .maxPointers(1)
    .activeOffsetX([-PAN_ACTIVATION_PX, PAN_ACTIVATION_PX])
    .failOffsetY([-PAN_ACTIVATION_PX, PAN_ACTIVATION_PX])
    .onStart(() => {
      swipeStart.value = progress.value;
    })
    .onUpdate((e) => {
      progress.value = resistOverscroll(swipeStart.value - e.translationX / width, maxIndex);
    })
    .onEnd((e) => {
      runOnJS(settleSwipe)(Math.round(swipeStart.value), e.translationX, e.velocityX);
    });

  const dismiss = Gesture.Pan()
    .enabled(!isZoomed)
    .maxPointers(1)
    .activeOffsetY(PAN_ACTIVATION_PX)
    .failOffsetX([-PAN_ACTIVATION_PX, PAN_ACTIVATION_PX])
    .onUpdate((e) => {
      dragY.value = Math.max(0, e.translationY);
    })
    .onEnd((e) => {
      if (e.translationY > DISMISS_DISTANCE || e.velocityY > DISMISS_VELOCITY) {
        runOnJS(onClose)();
        return;
      }
      dragY.value = withTiming(0, VIEWER_SETTLE_TIMING);
    });

  const tap = Gesture.Tap()
    .enabled(!isZoomed)
    .maxDistance(PAN_ACTIVATION_PX)
    .onEnd((e, success) => {
      if (success) runOnJS(closeOnOutsideTap)(e.x, e.y);
    });

  const trackStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -progress.value * width }, { translateY: dragY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      dragY.value,
      [0, BACKDROP_FADE_DISTANCE],
      [1, BACKDROP_MIN_OPACITY],
      Extrapolation.CLAMP,
    ),
  }));

  const chromeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(dragY.value, [0, CHROME_FADE_DISTANCE], [1, 0], Extrapolation.CLAMP),
  }));

  return {
    index,
    width,
    height,
    photoTop: photoArea.top,
    photoHeight: photoArea.height,
    gesture: ZOOM_ENABLED
      ? Gesture.Race(pinch, pan, swipe, dismiss, Gesture.Exclusive(doubleTap, tap))
      : Gesture.Race(swipe, dismiss, tap),
    zoomStyle,
    trackStyle,
    backdropStyle,
    chromeStyle,
    goBy,
    recordAspectRatio,
    onAccessibilityAction,
  };
}
