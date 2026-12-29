import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

function SwitchRow({ icon: Icon, title, subtitle, value, onChange }: Props) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={`${title}, ${subtitle}`}
      className="flex-row items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 active:opacity-90"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-accent">
        <Icon size={18} color={Theme.colors.accentForeground} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-semibold text-foreground">{title}</Text>
        <Text className="text-xs text-muted-foreground">{subtitle}</Text>
      </View>
      <View
        className="h-7 w-12 justify-center rounded-full px-0.5"
        style={{ backgroundColor: value ? Theme.brand.colorDark : Theme.colors.border }}
      >
        <View
          className={cn(
            'h-6 w-6 rounded-full bg-white shadow-sm',
            value ? 'self-end' : 'self-start',
          )}
        />
      </View>
    </Pressable>
  );
}

export default SwitchRow;
