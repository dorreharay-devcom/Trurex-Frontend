import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  icon: LucideIcon;
  label: string;
  hint?: string;
  divider?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

function SettingsRow({ icon: Icon, label, hint, divider = false, disabled, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      className={cn(
        'flex-row items-center gap-3 px-4 py-3.5 disabled:opacity-50',
        divider && 'border-t border-border',
      )}
    >
      <View className="h-9 w-9 items-center justify-center rounded-full bg-accent">
        <Icon size={17} color={Theme.colors.accentForeground} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-medium text-foreground">{label}</Text>
        {hint ? <Text className="text-xs text-muted-foreground">{hint}</Text> : null}
      </View>
      <ChevronRight size={18} color={Theme.colors.muted} />
    </TouchableOpacity>
  );
}

export default SettingsRow;
