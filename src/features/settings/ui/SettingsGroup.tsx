import React, { type ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = {
  title: string;
  children: ReactNode;
};

function SettingsGroup({ title, children }: Props) {
  return (
    <View className="gap-2">
      <Text
        accessibilityRole="header"
        className="px-1 text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        {title}
      </Text>
      <View className="overflow-hidden rounded-xl border border-border bg-card">{children}</View>
    </View>
  );
}

export default SettingsGroup;
