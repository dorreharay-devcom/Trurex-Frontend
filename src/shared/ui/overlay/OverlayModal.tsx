import React from 'react';
import {
  Modal,
  View,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardVisible } from '~/shared/hooks/useKeyboardVisible';
import type { OverlayModalProps } from '~/shared/types/overlayModal';
import { KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT } from '~/shared/config/keyboard';
import { modalConfig, OVERLAY_MODAL_PLATFORM_PROPS } from '~/shared/config/overlaySheet';
import { ModalToastLayer } from '~/shared/ui/toast/ModalToastLayer';
import { isWeb } from '~/shared/lib/ui/platform';
import { androidElevation, cn } from '~/shared/lib/ui/styles';

export type { OverlayModalProps } from '~/shared/types/overlayModal';

const TOP_BAR_DRAG_HEIGHT = 64;
const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 900;
const SNAP_BACK_MS = 200;

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    zIndex: 100,
    ...(isWeb ? { width: '100%', height: '100%', minHeight: '100%' } : null),
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 60,
  },
  sheetLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 61,
  },
  sheetMotion: {
    flex: 1,
    width: '100%',
  },
});

export function OverlayModal({
  visible = true,
  embedded = false,
  swipeToClose = true,
  onRequestClose,
  onDismiss,
  contentTranslateY,
  backdropBackground = modalConfig.layout.backdropBackground,
  children,
}: OverlayModalProps) {
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();
  const { height: windowHeight } = useWindowDimensions();
  const dragStart = useSharedValue(0);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      contentTranslateY.value,
      [0, Math.max(windowHeight, 1)],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: contentTranslateY.value }],
  }));

  const swipeDown = Gesture.Pan()
    .enabled(swipeToClose && !isWeb)
    .hitSlop({ top: 0, height: insets.top + TOP_BAR_DRAG_HEIGHT })
    .activeOffsetY(10)
    .failOffsetX([-20, 20])
    .onStart(() => {
      dragStart.value = contentTranslateY.value;
    })
    .onUpdate((e) => {
      contentTranslateY.value = Math.max(0, dragStart.value + e.translationY);
    })
    .onEnd((e) => {
      if (e.translationY > DISMISS_DISTANCE || e.velocityY > DISMISS_VELOCITY) {
        scheduleOnRN(onRequestClose);
        return;
      }
      contentTranslateY.value = withTiming(0, {
        duration: SNAP_BACK_MS,
        easing: Easing.out(Easing.cubic),
      });
    });

  const body = (
    <GestureHandlerRootView style={styles.root}>
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close dialog"
          onPress={onRequestClose}
          style={[StyleSheet.absoluteFill, { backgroundColor: backdropBackground }]}
          className={cn(isWeb && 'backdrop-blur-sm')}
        />
      </Animated.View>

      <KeyboardAvoidingView
        behavior={KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT}
        pointerEvents="box-none"
        style={styles.sheetLayer}
      >
        <GestureDetector gesture={swipeDown}>
          <Animated.View style={[styles.sheetMotion, sheetStyle]}>
            <View
              className="absolute inset-0 flex-col overflow-hidden bg-card sm:inset-4 sm:top-8 sm:rounded-2xl sm:shadow-elevated"
              style={[
                { paddingTop: insets.top, paddingBottom: keyboardVisible ? 0 : insets.bottom },
                androidElevation(12),
              ]}
            >
              {children}
            </View>
          </Animated.View>
        </GestureDetector>
      </KeyboardAvoidingView>
      <ModalToastLayer />
    </GestureHandlerRootView>
  );

  if (embedded) {
    return body;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      {...OVERLAY_MODAL_PLATFORM_PROPS}
      onRequestClose={onRequestClose}
      onDismiss={onDismiss}
    >
      {body}
    </Modal>
  );
}
