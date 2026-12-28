import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const ROWS = [
  { name: 96, body: ['100%', '72%'] },
  { name: 72, body: ['84%'] },
  { name: 112, body: ['100%', '56%'] },
] as const;

const CommentRowSkeleton = () => (
  <View className="gap-4">
    {ROWS.map((row, index) => (
      <View key={index} className="flex-row gap-2.5">
        <Skeleton className="mt-0.5 h-7 w-7 rounded-full bg-border/40" />
        <View className="min-w-0 flex-1 gap-2">
          <Skeleton className="h-3.5 rounded bg-border/40" style={{ width: row.name }} />
          {row.body.map((width) => (
            <Skeleton key={width} className="h-3 rounded bg-border/40" style={{ width }} />
          ))}
        </View>
      </View>
    ))}
  </View>
);

export default CommentRowSkeleton;
