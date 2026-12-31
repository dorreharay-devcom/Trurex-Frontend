import React from 'react';
import { Pressable, Text, View } from 'react-native';

type Props = {
  message: string;
  actionLabel: string;
  onAction: () => void;
};

function DeepLinkFallback({ message, actionLabel, onAction }: Props) {
  return (
    <View className="flex-1 items-center justify-center px-6">
      <Text className="mb-4 text-center text-foreground">{message}</Text>
      <Pressable
        onPress={onAction}
        accessibilityRole="button"
        className="rounded-lg bg-primary px-4 py-2"
      >
        <Text className="font-semibold text-primary-foreground">{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

export default DeepLinkFallback;
