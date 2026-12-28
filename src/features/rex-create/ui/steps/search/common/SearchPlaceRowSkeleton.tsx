import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const ROWS = [
  { title: '56%', subtitle: '78%' },
  { title: '44%', subtitle: '66%' },
  { title: '62%', subtitle: '72%' },
] as const;

const SearchPlaceRowSkeleton = () => (
  <View className="w-full">
    {ROWS.map((row, index) => (
      <View
        key={index}
        className="mb-2 w-full flex-row items-start gap-3 rounded-xl border-2 border-border bg-card p-4"
      >
        <Skeleton className="mt-0.5 h-5 w-5 rounded-full bg-border/40" />
        <View className="min-w-0 flex-1 gap-2.5">
          <Skeleton className="h-4 rounded bg-border/40" style={{ width: row.title }} />
          <Skeleton className="h-3.5 rounded bg-border/40" style={{ width: row.subtitle }} />
          <Skeleton className="h-3 w-20 rounded bg-border/40" />
        </View>
      </View>
    ))}
  </View>
);

export default SearchPlaceRowSkeleton;
