import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { cn } from '~/shared/lib/ui/styles';

const ICON_COLOR = {
  selected: '#1f1f1f',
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
      className={cn('flex-row rounded-full bg-neutral-200/60 p-1', disabled && 'opacity-50')}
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
              'flex-1 flex-row items-center justify-center gap-1.5 rounded-full px-3 py-2',
              selected && 'bg-white shadow-sm',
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
                selected ? 'text-[#1f1f1f]' : 'text-muted-foreground',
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
