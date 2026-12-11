import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  value: boolean;
  onChange: (value: boolean) => void;
};

function PrivateRexSwitch({ value, onChange }: Props) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel="Only me, keep this Rex private"
      className="flex-row items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 active:opacity-90"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-accent">
        <Lock size={18} color={Theme.colors.accentForeground} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-semibold text-foreground">Only me</Text>
        <Text className="text-xs text-muted-foreground">Keep this Rex private</Text>
      </View>
      <View
        className={cn(
          'h-7 w-12 justify-center rounded-full px-0.5',
          value ? 'bg-accent-foreground' : 'bg-border',
        )}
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

export default PrivateRexSwitch;
