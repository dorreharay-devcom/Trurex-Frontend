import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { FOCUS_VISIBLE_RING_CLASS } from '~/shared/config/inputFocus';
import { tabA11y } from '~/shared/lib/a11y';
import { cn } from '~/shared/lib/ui/styles';

type Option<T extends string> = {
  id: T;
  label: string;
};

type Props<T extends string> = {
  options: readonly Option<T>[];
  value: T;
  onChange: (id: T) => void;
};

function SegmentedControl<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <View accessibilityRole="tablist" className="flex-row rounded-full bg-neutral-200/60 p-1">
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            {...tabA11y(option.label, selected)}
            className={cn(
              'flex-1 items-center justify-center rounded-full px-2 py-2',
              FOCUS_VISIBLE_RING_CLASS,
              selected && 'bg-white shadow-sm',
            )}
          >
            <Text
              numberOfLines={1}
              className={cn(
                'text-[13px] font-semibold',
                selected ? 'text-[#1f1f1f]' : 'text-muted-foreground',
              )}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default SegmentedControl;
