import React from 'react';
import { View } from 'react-native';
import { responsiveGridLayout } from '~/shared/ui/layout/ResponsiveGrid';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

type Props = {
  windowWidth: number;
};

export function ProfileRexGridSkeleton({ windowWidth }: Props) {
  const { numColumns, gap } = responsiveGridLayout(windowWidth);
  const halfGap = gap / 2;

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
          <Skeleton style={{ width: '100%', aspectRatio: 1 }} className="rounded-xl bg-border/40" />
        </View>
      ))}
    </View>
  );
}
