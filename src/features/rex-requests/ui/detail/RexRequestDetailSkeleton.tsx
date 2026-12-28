import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { webContainerStyle } from '~/shared/lib/ui/styles';

const RESPONSE_WIDTHS = ['68%', '52%'] as const;

const SummaryCardSkeleton = () => (
  <View className="gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
    <View className="flex-row items-center gap-2">
      <Skeleton className="h-7 w-7 rounded-full bg-border/40" />
      <Skeleton className="h-3.5 w-40 rounded bg-border/40" />
    </View>
    <View className="gap-2">
      <Skeleton className="h-5 w-full rounded-md bg-border/40" />
      <Skeleton className="h-5 rounded-md bg-border/40" style={{ width: '64%' }} />
    </View>
    <View className="flex-row gap-1.5">
      <Skeleton className="h-6 w-20 rounded-full bg-border/40" />
      <Skeleton className="h-6 w-16 rounded-full bg-border/40" />
    </View>
    <Skeleton className="h-3 w-48 rounded bg-border/40" />
  </View>
);

const RexRequestDetailSkeleton = () => (
  <View className="flex-1 overflow-hidden">
    <View style={[webContainerStyle, { padding: 16, gap: 20 }]}>
      <SummaryCardSkeleton />
      <Skeleton className="h-12 w-full rounded-full bg-border/40" />
      <View className="gap-2">
        {RESPONSE_WIDTHS.map((width) => (
          <View
            key={width}
            className="flex-row items-center gap-3 rounded-xl border border-border bg-card p-3"
          >
            <Skeleton className="h-9 w-9 rounded-full bg-border/40" />
            <View className="min-w-0 flex-1 gap-1.5">
              <Skeleton className="h-3 w-32 rounded bg-border/40" />
              <Skeleton className="h-3.5 rounded bg-border/40" style={{ width }} />
            </View>
          </View>
        ))}
      </View>
    </View>
  </View>
);

export default RexRequestDetailSkeleton;
