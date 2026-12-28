import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

type CategoryGridSkeletonProps = {
  itemPct: `${number}%`;
  count: number;
  tileHeight?: number;
};

const CategoryGridSkeleton = ({ itemPct, count, tileHeight = 74 }: CategoryGridSkeletonProps) => {
  return (
    <View className="w-full flex-row flex-wrap">
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={{ width: itemPct, padding: 6 }}>
          <Skeleton
            style={{ width: '100%', height: tileHeight }}
            className="rounded-2xl bg-border/40"
          />
        </View>
      ))}
    </View>
  );
};

export default CategoryGridSkeleton;
