import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const ROWS = [
  { meta: 96, place: 160 },
  { meta: 80, place: 128 },
  { meta: 112, place: 144 },
] as const;

const RexRequestResponsesSkeleton = () => (
  <View className="gap-4">
    {ROWS.map((row, index) => (
      <View key={index} className="flex-row items-center gap-3">
        <Skeleton className="h-9 w-9 rounded-full bg-border/40" />
        <View className="min-w-0 flex-1 gap-2">
          <Skeleton className="h-3 rounded bg-border/40" style={{ width: row.meta }} />
          <Skeleton className="h-3.5 rounded bg-border/40" style={{ width: row.place }} />
        </View>
      </View>
    ))}
  </View>
);

export default RexRequestResponsesSkeleton;
