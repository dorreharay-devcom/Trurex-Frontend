import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowLeft, ArrowRight, RefreshCw, type LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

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
  showMove: boolean;
  disabled: boolean;
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onReplace: () => void;
};

function PhotoArrangeBar({
  canMoveLeft,
  canMoveRight,
  showMove,
  disabled,
  onMoveLeft,
  onMoveRight,
  onReplace,
}: Props) {
  return (
    <View className="flex-row flex-wrap items-center gap-2">
      {showMove ? (
        <>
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
        </>
      ) : null}
      <ArrangeButton icon={RefreshCw} label="Replace" disabled={disabled} onPress={onReplace} />
    </View>
  );
}

export default PhotoArrangeBar;
