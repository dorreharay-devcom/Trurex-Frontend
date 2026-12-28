import React from 'react';
import { View } from 'react-native';
import RowSkeletonList from '~/shared/ui/primitives/RowSkeletonList';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { webContainerStyle } from '~/shared/lib/ui/styles';

const CircleDetailSkeleton = () => (
  <View className="w-full px-4 pt-6" style={webContainerStyle}>
    <View className="mb-8 items-center gap-2">
      <Skeleton className="mb-1 h-20 w-20 rounded-full bg-border/40" />
      <Skeleton className="h-7 w-40 rounded-md bg-border/40" />
      <Skeleton className="h-4 w-20 rounded bg-border/40" />
    </View>
    <Skeleton className="mb-3 h-5 w-24 rounded bg-border/40" />
    <RowSkeletonList count={3} className="gap-2" />
  </View>
);

export default CircleDetailSkeleton;
