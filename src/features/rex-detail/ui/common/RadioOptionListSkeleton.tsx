import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const LABEL_WIDTHS = ['72%', '58%', '84%', '64%'] as const;

const RadioOptionListSkeleton = () => (
  <View>
    <Skeleton className="mb-4 h-4 w-4/5 rounded bg-border/40" />
    <View className="pb-2">
      {LABEL_WIDTHS.map((width) => (
        <View key={width} className="mb-2.5 flex-row items-center gap-3 py-1.5">
          <Skeleton className="h-4 w-4 rounded-full bg-border/40" />
          <Skeleton className="h-3.5 rounded bg-border/40" style={{ width }} />
        </View>
      ))}
    </View>
  </View>
);

export default RadioOptionListSkeleton;
