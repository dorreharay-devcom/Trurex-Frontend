import React from 'react';
import { Pressable, Text, View } from 'react-native';

type Props = {
  emoji: string;
  label: string;
  onPress: () => void;
};

function ProfileHighlightTile({ emoji, label, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="w-[72px] items-center gap-1.5 active:opacity-70"
    >
      <View className="h-14 w-14 items-center justify-center rounded-full border border-border bg-card">
        <Text className="text-2xl">{emoji}</Text>
      </View>
      <Text className="text-xs font-medium text-foreground" numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

export default ProfileHighlightTile;
