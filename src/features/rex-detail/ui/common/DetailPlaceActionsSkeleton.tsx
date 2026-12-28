import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

type Props = {
  withAddOwn: boolean;
};

const DetailPlaceActionsSkeleton = ({ withAddOwn }: Props) => (
  <View className="flex-row gap-2">
    <Skeleton className="h-[42px] flex-1 rounded-lg bg-border/40" />
    {withAddOwn ? <Skeleton className="h-[42px] flex-1 rounded-lg bg-border/40" /> : null}
  </View>
);

export default DetailPlaceActionsSkeleton;
