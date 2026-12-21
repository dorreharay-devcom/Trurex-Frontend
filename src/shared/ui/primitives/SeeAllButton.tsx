import React from 'react';
import { Pressable, Text } from 'react-native';
import { ChevronDown, ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  label: string;
  chevron?: 'right' | 'down';
  onPress: () => void;
};

function SeeAllButton({ label, chevron = 'right', onPress }: Props) {
  const Chevron = chevron === 'down' ? ChevronDown : ChevronRight;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="flex-row items-center justify-center gap-1 rounded-xl bg-border/30 py-3 active:opacity-70"
    >
      <Text className="text-sm font-semibold text-foreground">{label}</Text>
      <Chevron size={16} color={Theme.colors.foreground} />
    </Pressable>
  );
}

export default SeeAllButton;
