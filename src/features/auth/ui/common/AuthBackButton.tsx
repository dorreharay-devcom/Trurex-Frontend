import React from 'react';
import { Pressable, Text, type StyleProp, type ViewStyle } from 'react-native';
import { Theme } from '~/shared/theme/Theme';
import { ArrowLeft } from '~/shared/ui/icons';

type Props = {
  onPress: () => void;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
};

const AuthBackButton = ({ onPress, accessibilityLabel, style }: Props) => (
  <Pressable
    onPress={onPress}
    hitSlop={8}
    className="absolute left-4 z-10 flex-row items-center gap-1.5 rounded-lg py-2 active:opacity-80"
    style={style}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
  >
    <ArrowLeft size={20} color={Theme.colors.secondaryText} />
    <Text className="text-sm font-medium text-foreground">Back</Text>
  </Pressable>
);

export default AuthBackButton;
