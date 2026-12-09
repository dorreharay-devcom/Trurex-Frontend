import React, { type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  trailing: ReactNode;
  selected: boolean;
  divider?: boolean;
  disabled?: boolean;
  role?: 'checkbox' | 'button';
  onPress: () => void;
};

function CirclePickRow({
  title,
  subtitle,
  icon,
  trailing,
  selected,
  divider = false,
  disabled = false,
  role = 'checkbox',
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={role}
      accessibilityLabel={title}
      accessibilityState={role === 'checkbox' ? { checked: selected, disabled } : { disabled }}
      className={cn(
        'flex-row items-center gap-3 px-4 py-3 active:bg-muted/20',
        divider && 'border-t border-border',
      )}
    >
      {icon}
      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-semibold text-foreground" numberOfLines={1}>
          {title}
        </Text>
        <Text className="text-xs text-muted-foreground" numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      {trailing}
    </Pressable>
  );
}

export default CirclePickRow;
