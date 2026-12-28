import React from 'react';
import { View } from 'react-native';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const CARD_TITLE_WIDTHS = ['70%', '54%', '82%'] as const;

function CollectionDetailSkeleton({ onBack }: { onBack: () => void }) {
  return (
    <View className="min-h-0 flex-1">
      <DetailTopBar onBack={onBack} />
      <View style={webContainerStyle}>
        <View className="px-4 pt-6">
          <Skeleton className="h-6 w-48 rounded-md bg-border/40" />
          <Skeleton className="mt-2 h-3 w-28 rounded-md bg-border/40" />
          <View className="my-4 h-px bg-border" />
        </View>
        {CARD_TITLE_WIDTHS.map((width) => (
          <View key={width} className="mb-3 px-4">
            <View className="flex-row gap-3 rounded-xl border border-border bg-card p-4">
              <Skeleton className="h-[72px] w-[72px] rounded-lg bg-border/40" />
              <View className="min-w-0 flex-1 gap-2">
                <Skeleton className="h-4 rounded-md bg-border/40" style={{ width }} />
                <Skeleton className="h-3 w-24 rounded-md bg-border/40" />
                <Skeleton className="h-3 w-32 rounded-md bg-border/40" />
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

export default CollectionDetailSkeleton;
