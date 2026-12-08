import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  disabled: boolean;
  onPress: () => void;
};

const CreateCircleTrigger = ({ disabled, onPress }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      className="flex-row items-center gap-3 px-4 py-3 active:opacity-70"
    >
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-accent">
        <Plus size={18} color={Theme.colors.accentForeground} />
      </View>
      <Text className="text-sm font-semibold text-foreground">Create new circle</Text>
    </Pressable>
  );
};

export default CreateCircleTrigger;
