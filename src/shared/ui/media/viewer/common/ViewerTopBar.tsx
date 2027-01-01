import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '~/shared/theme/Theme';
import { VIEWER_BAR_HEIGHT, VIEWER_BAR_TOP_GAP } from '~/shared/config/photoViewer';
import { X } from '~/shared/ui/icons';

type Props = {
  position: number;
  count: number;
  style: ViewStyle;
  onClose: () => void;
};

function ViewerTopBar({ position, count, style, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[styles.bar, { paddingTop: insets.top + VIEWER_BAR_TOP_GAP }, style]}
    >
      <View
        pointerEvents="box-none"
        className="flex-row items-center justify-between px-4"
        style={{ height: VIEWER_BAR_HEIGHT }}
      >
        <View className="h-10 w-10" />
        {count > 1 ? (
          <Text
            className="text-sm font-semibold text-white"
            accessibilityLiveRegion="polite"
            accessibilityLabel={`Photo ${position} of ${count}`}
          >
            {position} / {count}
          </Text>
        ) : null}
        <Pressable
          onPress={onClose}
          hitSlop={8}
          className="h-10 w-10 items-center justify-center rounded-full bg-white/15 active:bg-white/25"
          accessibilityRole="button"
          accessibilityLabel="Close photo viewer"
        >
          <X size={22} color={Theme.colors.white} />
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', top: 0, left: 0, right: 0 },
});

export default ViewerTopBar;
