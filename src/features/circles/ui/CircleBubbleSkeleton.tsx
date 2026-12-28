import React from 'react';
import { View } from 'react-native';
import { cn } from '~/shared/lib/ui/styles';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const LABEL_WIDTHS = [44, 56, 40, 52];

type Props = {
  className?: string;
  withSubtitle?: boolean;
};

const CircleBubbleSkeleton = ({ className, withSubtitle = false }: Props) => (
  <View className={cn('flex-row flex-wrap gap-x-1.5 gap-y-4', className)}>
    {LABEL_WIDTHS.map((width, index) => (
      <View key={index} className="w-[76px] items-center gap-1.5">
        <Skeleton className="h-16 w-16 rounded-full bg-border/40" />
        <Skeleton className="h-3 rounded-md bg-border/40" style={{ width }} />
        {withSubtitle ? (
          <Skeleton className="h-2.5 rounded-md bg-border/40" style={{ width: width - 12 }} />
        ) : null}
      </View>
    ))}
  </View>
);

export default CircleBubbleSkeleton;
