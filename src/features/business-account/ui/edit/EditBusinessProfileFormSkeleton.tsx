import React from 'react';
import { View } from 'react-native';
import { cn } from '~/shared/lib/ui/styles';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

function FieldSkeleton({ inputClassName }: { inputClassName: string }) {
  return (
    <View className="gap-1.5">
      <Skeleton className="h-3.5 w-28 rounded-md bg-border/40" />
      <Skeleton className={cn('w-full rounded-lg bg-border/40', inputClassName)} />
    </View>
  );
}

function EditBusinessProfileFormSkeleton() {
  return (
    <View className="gap-6 px-4 py-6">
      <FieldSkeleton inputClassName="h-12" />
      <FieldSkeleton inputClassName="h-12" />
      <FieldSkeleton inputClassName="h-24" />
    </View>
  );
}

export default EditBusinessProfileFormSkeleton;
