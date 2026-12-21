import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { cn } from '~/shared/lib/ui/styles';
import { Theme } from '~/shared/theme/Theme';

const ICON_COLOR = {
  selected: Theme.colors.primaryForeground,
  idle: '#8a8a8a',
} as const;

export type PillTabOption<T extends string> = {
  id: T;
  label: string;
  icon: LucideIcon;
};

type Props<T extends string> = {
  options: readonly PillTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
};

export function PillTabs<T extends string>({ options, value, onChange, disabled }: Props<T>) {
  return (
    <View
      accessibilityRole="tablist"
      className={cn('flex-row rounded-full bg-neutral-200/60 p-1.5', disabled && 'opacity-50')}
    >
      {options.map(({ id, label, icon: Icon }) => {
        const selected = id === value;
        return (
          <Pressable
            key={id}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected, disabled }}
            disabled={disabled}
            onPress={() => onChange(id)}
            className={cn(
              'flex-1 flex-row items-center justify-center gap-1.5 rounded-full border px-3 py-2',
              selected ? 'border-primary bg-primary/60' : 'border-transparent',
            )}
          >
            <Icon
              size={15}
              strokeWidth={2}
              color={selected ? ICON_COLOR.selected : ICON_COLOR.idle}
            />
            <Text
              numberOfLines={1}
              className={cn(
                'shrink text-[13px] font-semibold',
                selected ? 'text-primary-foreground' : 'text-muted-foreground',
              )}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
