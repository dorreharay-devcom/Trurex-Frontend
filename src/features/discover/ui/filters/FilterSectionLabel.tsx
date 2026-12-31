import React, { type ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = {
  children: string;
  icon?: ReactNode;
  trailing?: ReactNode;
};

const FilterSectionLabel = ({ children, icon, trailing }: Props) => (
  <View className="mb-3 flex-row items-center justify-between">
    <View className="flex-row items-center gap-2">
      {icon}
      <Text
        accessibilityRole="header"
        className="text-sm font-display font-semibold text-foreground"
      >
        {children}
      </Text>
    </View>
    {trailing}
  </View>
);

export default FilterSectionLabel;
