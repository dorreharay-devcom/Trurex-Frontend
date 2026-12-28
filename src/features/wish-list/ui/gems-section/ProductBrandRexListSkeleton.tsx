import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const NAME_WIDTHS = [128, 96, 112] as const;

const ProductBrandRexListSkeleton = () => (
  <View>
    {NAME_WIDTHS.map((width, index) => (
      <View key={index} className="flex-row items-center gap-3 px-4 py-3">
        <Skeleton className="h-12 w-12 rounded-lg bg-border/40" />
        <View className="min-w-0 flex-1 gap-1.5">
          <Skeleton className="h-4 rounded bg-border/40" style={{ width }} />
          <Skeleton className="h-3 w-20 rounded bg-border/40" />
        </View>
        <Skeleton className="h-7 w-16 rounded-full bg-border/40" />
      </View>
    ))}
  </View>
);

export default ProductBrandRexListSkeleton;
