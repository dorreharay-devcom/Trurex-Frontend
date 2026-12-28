import React from 'react';
import { View } from 'react-native';
import { CREATE_REC_STEP_INNER } from '~/features/rex-create/config/layout';
import { REX_HERO_ASPECT } from '~/features/rex-detail/ui/carousel/RexMediaCarousel';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { cn } from '~/shared/lib/ui/styles';

const DetailBodySkeleton = () => (
  <View className="flex-1 items-center overflow-hidden">
    <View className={cn(CREATE_REC_STEP_INNER, 'gap-6')}>
      <Skeleton
        className="w-full rounded-xl bg-border/40"
        style={{ aspectRatio: REX_HERO_ASPECT }}
      />
      <View className="gap-2">
        <Skeleton className="h-7 w-3/4 rounded-md bg-border/40" />
        <Skeleton className="h-4 w-1/2 rounded bg-border/40" />
      </View>
      <View className="flex-row items-center gap-3 py-1">
        <Skeleton className="h-9 w-9 rounded-full bg-border/40" />
        <View className="min-w-0 flex-1 gap-1.5">
          <Skeleton className="h-3.5 w-28 rounded bg-border/40" />
          <Skeleton className="h-3 w-20 rounded bg-border/40" />
        </View>
      </View>
      <View className="gap-2">
        <Skeleton className="h-3 w-full rounded bg-border/40" />
        <Skeleton className="h-3 rounded bg-border/40" style={{ width: '88%' }} />
        <Skeleton className="h-3 rounded bg-border/40" style={{ width: '62%' }} />
      </View>
    </View>
  </View>
);

export default DetailBodySkeleton;
