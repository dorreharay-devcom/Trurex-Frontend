import React from 'react';
import { Pressable, Text, View } from 'react-native';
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
    <View accessibilityRole="tablist" className="flex-row rounded-full bg-neutral-200/60 p-1.5">
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            {...tabA11y(option.label, selected)}
            className={cn(
              'flex-1 items-center justify-center rounded-full border px-2 py-2',
              selected ? 'border-primary bg-primary/60' : 'border-transparent',
            )}
          >
            <Text
              numberOfLines={1}
              className={cn(
                'text-[13px] font-semibold',
                selected ? 'text-primary-foreground' : 'text-muted-foreground',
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
