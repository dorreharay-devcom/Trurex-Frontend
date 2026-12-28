import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const TITLE_WIDTHS = ['62%', '48%', '70%', '54%'] as const;

const MapListSkeleton = () => (
  <View>
    {TITLE_WIDTHS.map((width, index) => (
      <View key={index} className="mb-2.5 flex-row items-center gap-3 p-3 px-7">
        <Skeleton className="h-12 w-12 rounded-lg bg-border/40" />
        <View className="min-w-0 flex-1 gap-1.5">
          <Skeleton className="h-3.5 rounded bg-border/40" style={{ width }} />
          <Skeleton className="h-3 w-24 rounded bg-border/40" />
        </View>
      </View>
    ))}
  </View>
);

export default MapListSkeleton;
