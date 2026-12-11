import React from 'react';
import { Pressable, Text } from 'react-native';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  label: string;
  selected: boolean;
  accessibilityLabel?: string;
  onPress: () => void;
};

function SelectChip({ label, selected, accessibilityLabel, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={accessibilityLabel ?? label}
      style={{ maxWidth: '100%' }}
      className={cn(
        'rounded-full border px-3 py-1.5 active:opacity-80',
        selected ? 'border-accent-foreground bg-accent' : 'border-transparent bg-border/30',
      )}
    >
      <Text className={cn('text-sm text-foreground', selected ? 'font-semibold' : 'font-normal')}>
        {label}
      </Text>
    </Pressable>
  );
}

export default SelectChip;
