import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const TITLE_WIDTHS = ['72%', '56%', '84%', '64%'] as const;

function SelectableSheetRowSkeleton() {
  return (
    <>
      {TITLE_WIDTHS.map((width) => (
        <View key={width} className="w-full flex-row items-center gap-3 rounded-xl p-3">
          <Skeleton className="h-10 w-10 rounded-lg bg-border/40" />
          <View className="min-w-0 flex-1 gap-1.5">
            <Skeleton className="h-3.5 rounded-md bg-border/40" style={{ width }} />
            <Skeleton className="h-3 w-20 rounded-md bg-border/40" />
          </View>
          <Skeleton className="h-6 w-6 rounded-full bg-border/40" />
        </View>
      ))}
    </>
  );
}

export default SelectableSheetRowSkeleton;
