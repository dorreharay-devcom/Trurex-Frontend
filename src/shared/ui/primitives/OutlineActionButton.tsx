import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  icon: LucideIcon;
  label: string;
  accessibilityLabel?: string;
  onPress: () => void;
};

function OutlineActionButton({ icon: Icon, label, accessibilityLabel, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      className="flex-1 flex-row items-center justify-center gap-1.5 rounded-lg border border-border py-2.5"
    >
      <Icon size={15} color={Theme.colors.foreground} />
      <Text className="text-sm font-medium text-foreground" numberOfLines={1}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default OutlineActionButton;
