import React, { type ReactNode } from 'react';
import { View } from 'react-native';
import { BusinessPhotoGridSkeleton } from '~/features/business/ui/BusinessPhotoGrid';
import { BusinessRexListSkeleton } from '~/features/business/ui/BusinessRexList';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

function ScoreCardSkeleton() {
  return (
    <View className="flex-1 gap-2 px-5 py-3">
      <Skeleton className="h-5 w-20 rounded-md bg-border/40" />
      <Skeleton className="h-3.5 w-24 rounded-md bg-border/40" />
      <Skeleton className="h-3 w-32 rounded-md bg-border/40" />
    </View>
  );
}

type Props = {
  headerAction?: ReactNode;
};

function BusinessPageContentSkeleton({ headerAction }: Props) {
  return (
    <View className="w-full max-w-xl gap-6 self-center">
      <View className="gap-4">
        <BusinessPhotoGridSkeleton />
        <View className="gap-2">
          <Skeleton className="h-7 w-56 rounded-md bg-border/40" />
          <Skeleton className="h-3.5 w-40 rounded-md bg-border/40" />
        </View>
        {headerAction}
        <View className="flex-row gap-2">
          <Skeleton className="h-6 w-20 rounded-full bg-border/40" />
          <Skeleton className="h-6 w-16 rounded-full bg-border/40" />
        </View>
      </View>
      <View className="flex-row gap-3">
        <ScoreCardSkeleton />
        <ScoreCardSkeleton />
      </View>
      <View className="gap-3">
        <Skeleton className="h-3 w-16 rounded-md bg-border/40" />
        <View className="flex-row flex-wrap gap-2">
          <Skeleton className="h-8 w-20 rounded-full bg-border/40" />
          <Skeleton className="h-8 w-24 rounded-full bg-border/40" />
          <Skeleton className="h-8 w-16 rounded-full bg-border/40" />
        </View>
      </View>
      <View className="flex-row gap-2">
        <Skeleton className="h-8 w-28 rounded-full bg-border/40" />
        <Skeleton className="h-8 w-28 rounded-full bg-border/40" />
      </View>
      <BusinessRexListSkeleton />
    </View>
  );
}

export default BusinessPageContentSkeleton;
