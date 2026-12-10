import React from 'react';
import { Pressable, Text } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  label: string;
  onPress: () => void;
};

function SeeAllButton({ label, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="flex-row items-center justify-center gap-1 py-3 active:opacity-70"
    >
      <Text className="text-sm font-semibold text-accent-foreground">{label}</Text>
      <ChevronRight size={16} color={Theme.colors.accentForeground} />
    </Pressable>
  );
}

export default SeeAllButton;
