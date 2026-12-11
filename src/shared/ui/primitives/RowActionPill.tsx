import React from 'react';
import { Pressable, Text } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  icon?: LucideIcon;
  label: string;
  accessibilityLabel?: string;
  onPress: () => void;
};

function RowActionPill({ icon: Icon, label, accessibilityLabel, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      className="shrink-0 flex-row items-center gap-1 rounded-full bg-border/30 px-3 py-1.5 active:opacity-70"
    >
      {Icon ? <Icon size={13} color={Theme.colors.foreground} /> : null}
      <Text className="text-xs font-semibold text-foreground">{label}</Text>
    </Pressable>
  );
}

export default RowActionPill;
