import React from 'react';
import { View } from 'react-native';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const DESCRIPTION_WIDTHS = ['82%', '64%', '74%', '58%'] as const;

const NotificationListSkeleton = () => (
  <>
    {DESCRIPTION_WIDTHS.map((width, index) => (
      <View key={index} className="flex-row items-start gap-3 px-4 py-3">
        <Skeleton className="h-9 w-9 rounded-full bg-border/40" />
        <View className="min-w-0 flex-1 gap-1.5 pt-0.5">
          <Skeleton className="h-3.5 rounded bg-border/40" style={{ width }} />
          <Skeleton className="h-3 w-16 rounded bg-border/40" />
        </View>
      </View>
    ))}
  </>
);

export default NotificationListSkeleton;
