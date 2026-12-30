import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  accessibilityLabel: string;
  onPress?: () => void;
};

function NewItemButton({ accessibilityLabel, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="min-h-10 flex-row items-center gap-1.5 rounded-xl bg-primary px-3"
    >
      <Plus size={16} color={Theme.colors.primaryForeground} />
      <Text className="text-sm font-semibold text-primary-foreground">New</Text>
    </TouchableOpacity>
  );
}

export default NewItemButton;
