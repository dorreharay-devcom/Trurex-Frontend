import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import { ArrowLeft, ArrowRight } from '~/shared/ui/icons';

type ArrangeButtonProps = {
  icon: LucideIcon;
  label: string;
  disabled: boolean;
  onPress: () => void;
};

function ArrangeButton({ icon: Icon, label, disabled, onPress }: ArrangeButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={cn(
        'flex-row items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 active:border-primary/40',
        disabled && 'opacity-40',
      )}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
    >
      <Icon size={14} color={Theme.colors.foreground} />
      <Text className="text-xs font-medium text-foreground">{label}</Text>
    </Pressable>
  );
}

type Props = {
  canMoveLeft: boolean;
  canMoveRight: boolean;
  disabled: boolean;
  onMoveLeft: () => void;
  onMoveRight: () => void;
};

function MediaArrangeBar({ canMoveLeft, canMoveRight, disabled, onMoveLeft, onMoveRight }: Props) {
  return (
    <View className="flex-row flex-wrap items-center gap-2">
      <ArrangeButton
        icon={ArrowLeft}
        label="Move left"
        disabled={disabled || !canMoveLeft}
        onPress={onMoveLeft}
      />
      <ArrangeButton
        icon={ArrowRight}
        label="Move right"
        disabled={disabled || !canMoveRight}
        onPress={onMoveRight}
      />
    </View>
  );
}

export default MediaArrangeBar;
