import React from 'react';
import { Pressable, Text } from 'react-native';

type Props = {
  onPress: () => void;
};

function AddManualPlaceButton({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Add a new place manually"
      className="mt-1 self-center py-2 active:opacity-70"
    >
      <Text className="text-sm text-muted-foreground">
        Can&apos;t find it?{' '}
        <Text className="font-semibold text-accent-foreground">Add it manually</Text>
      </Text>
    </Pressable>
  );
}

export default AddManualPlaceButton;
