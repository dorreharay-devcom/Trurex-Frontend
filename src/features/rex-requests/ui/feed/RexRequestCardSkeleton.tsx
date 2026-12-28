import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const RexRequestCardSkeleton = () => (
  <View className="rounded-xl border border-border bg-card p-4">
    <View className="flex-row items-center gap-2">
      <View className="min-w-0 flex-1 flex-row items-center gap-2">
        <Skeleton className="h-7 w-7 rounded-full bg-border/40" />
        <Skeleton className="h-3 w-32 rounded-md bg-border/40" />
      </View>
      <Skeleton className="h-3 w-12 rounded-md bg-border/40" />
    </View>

    <View className="mt-2.5 gap-2">
      <Skeleton className="h-4 w-full rounded-md bg-border/40" />
      <Skeleton className="h-4 rounded-md bg-border/40" style={{ width: '64%' }} />
    </View>

    <View className="mt-3 flex-row gap-4">
      <Skeleton className="h-3 w-20 rounded-md bg-border/40" />
      <Skeleton className="h-3 w-14 rounded-md bg-border/40" />
    </View>
  </View>
);

export default RexRequestCardSkeleton;
