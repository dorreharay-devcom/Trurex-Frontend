import React from 'react';
import { View } from 'react-native';
import { responsiveGridLayout } from '~/shared/ui/layout/ResponsiveGrid';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

type Props = {
  windowWidth: number;
};

export function ProfileCollectionsSkeleton({ windowWidth }: Props) {
  const { numColumns, gap } = responsiveGridLayout(windowWidth);
  const halfGap = gap / 2;
  const aspect = 176 / 224;

  return (
    <View className="w-full flex-row flex-wrap" style={{ marginHorizontal: -halfGap }}>
      {Array.from({ length: numColumns * 2 }, (_, i) => (
        <View
          key={i}
          style={{
            width: `${100 / numColumns}%`,
            paddingHorizontal: halfGap,
            marginBottom: gap,
          }}
        >
          <Skeleton
            style={{ width: '100%', aspectRatio: aspect }}
            className="rounded-xl bg-border/40"
          />
        </View>
      ))}
    </View>
  );
}
