import React, { type ReactNode } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

type Props = {
  index: number;
  onPress?: (index: number) => void;
  accessibilityLabel: string;
  accessibilityHint?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

function PhotoTapTarget({
  index,
  onPress,
  accessibilityLabel,
  accessibilityHint = 'Opens the photo full screen',
  className,
  style,
  children,
}: Props) {
  if (!onPress) {
    return (
      <View className={className} style={style}>
        {children}
      </View>
    );
  }

  return (
    <Pressable
      onPress={() => onPress(index)}
      className={className}
      style={style}
      accessibilityRole="imagebutton"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
    >
      {children}
    </Pressable>
  );
}

export default PhotoTapTarget;
