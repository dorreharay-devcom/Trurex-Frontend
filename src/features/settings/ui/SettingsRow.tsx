import React, { type ReactNode } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import { ChevronRight } from '~/shared/ui/icons';

type Props = {
  icon: LucideIcon;
  label: string;
  hint?: string;
  divider?: boolean;
  disabled?: boolean;
  trailing?: ReactNode;
  onPress?: () => void;
};

function SettingsRow({
  icon: Icon,
  label,
  hint,
  divider = false,
  disabled,
  trailing,
  onPress,
}: Props) {
  const rowClassName = cn(
    'flex-row items-center gap-3 px-4 py-3.5',
    divider && 'border-t border-border',
  );
  const content = (
    <>
      <View className="h-9 w-9 items-center justify-center rounded-full bg-accent">
        <Icon size={17} color={Theme.colors.accentForeground} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-medium text-foreground">{label}</Text>
        {hint ? <Text className="text-xs text-muted-foreground">{hint}</Text> : null}
      </View>
      {trailing ?? (onPress ? <ChevronRight size={18} color={Theme.colors.muted} /> : null)}
    </>
  );

  if (!onPress) {
    return (
      <View accessible accessibilityLabel={label} className={rowClassName}>
        {content}
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      className={cn(rowClassName, 'disabled:opacity-50')}
    >
      {content}
    </TouchableOpacity>
  );
}

export default SettingsRow;
