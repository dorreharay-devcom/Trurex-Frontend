import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  icon: LucideIcon;
  label: string;
  destructive?: boolean;
  onPress: () => void;
};

function AccountMenuRow({ icon: Icon, label, destructive = false, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="w-full flex-row items-center gap-3 rounded-xl p-3"
    >
      <View
        className={cn(
          'h-10 w-10 items-center justify-center rounded-xl',
          destructive ? 'bg-destructive/10' : 'bg-accent',
        )}
      >
        <Icon size={20} color={destructive ? Theme.colors.destructive : Theme.colors.foreground} />
      </View>
      <Text
        className={cn(
          'text-sm font-semibold',
          destructive ? 'text-destructive' : 'text-foreground',
        )}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default AccountMenuRow;
