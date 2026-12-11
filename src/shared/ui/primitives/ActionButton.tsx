import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

type Variant = 'outline' | 'primary';

type Props = {
  icon: LucideIcon;
  label: string;
  variant?: Variant;
  accessibilityLabel?: string;
  onPress: () => void;
};

function ActionButton({
  icon: Icon,
  label,
  variant = 'outline',
  accessibilityLabel,
  onPress,
}: Props) {
  const primary = variant === 'primary';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      className={cn(
        'flex-1 flex-row items-center justify-center gap-1.5 rounded-lg py-2.5',
        primary ? 'bg-primary' : 'border border-border',
      )}
    >
      <Icon size={15} color={primary ? Theme.colors.primaryForeground : Theme.colors.foreground} />
      <Text
        className={cn(
          'text-sm',
          primary ? 'font-semibold text-primary-foreground' : 'font-medium text-foreground',
        )}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default ActionButton;
