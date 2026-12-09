import React, { type ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = {
  title: string;
  children: ReactNode;
};

function PickSection({ title, children }: Props) {
  return (
    <View className="gap-2">
      <Text className="px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </Text>
      {children}
    </View>
  );
}

export default PickSection;
