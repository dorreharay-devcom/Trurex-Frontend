import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

const BAR_TOP_GAP = 8;

type Props = {
  position: number;
  count: number;
  style: ViewStyle;
  onClose: () => void;
};

function ViewerTopBar({ position, count, style, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Animated.View pointerEvents="box-none" style={[styles.bar, style]}>
      <View
        pointerEvents="box-none"
        className="flex-row items-center justify-between px-4"
        style={{ paddingTop: insets.top + BAR_TOP_GAP }}
      >
        <View className="h-10 w-10" />
        <Text
          className="text-sm font-semibold text-white"
          accessibilityLiveRegion="polite"
          accessibilityLabel={`Photo ${position} of ${count}`}
        >
          {position} / {count}
        </Text>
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
