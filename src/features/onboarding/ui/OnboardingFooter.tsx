import React from 'react';
import { Pressable, Text, View } from 'react-native';

type Props = {
  label: string;
  onPress: () => void;
};

const OnboardingFooter = ({ label, onPress }: Props) => (
  <View className="items-center px-5 pb-4 pt-3">
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="h-14 w-full items-center justify-center rounded-full bg-foreground active:opacity-90"
    >
      <Text className="text-base font-semibold text-white">{label}</Text>
    </Pressable>
  </View>
);

export default OnboardingFooter;
