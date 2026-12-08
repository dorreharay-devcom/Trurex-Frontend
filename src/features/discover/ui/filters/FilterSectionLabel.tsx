import React from 'react';
import { Text } from 'react-native';

const FilterSectionLabel = ({ children }: { children: string }) => (
  <Text className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
    {children}
  </Text>
);

export default FilterSectionLabel;
