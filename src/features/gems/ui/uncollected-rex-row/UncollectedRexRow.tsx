import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import { RexCoverThumbnail } from '~/shared/ui/media/RexCoverThumbnail';
import RemoveIconButton from '~/features/collections/ui/common/RemoveIconButton';
import type { GroupedRowPosition } from '~/features/gems/lib/uncollectedRows';
import RowActionPill from '~/shared/ui/primitives/RowActionPill';
import { categoryDisplayLabel } from '~/shared/lib/recommendation';
import { cn } from '~/shared/lib/ui/styles';
import type { Recommendation } from '~/shared/types/recommendation';

type Props = {
  item: Recommendation;
  position: GroupedRowPosition;
  onPress?: () => void;
  onAdd: () => void;
  onRemove: () => void;
};

function metaLine(item: Recommendation): string {
  const place = item.isOnlinePlace ? item.placeWebsiteUrl : item.location;
  return [categoryDisplayLabel(item.category), place].filter(Boolean).join(' · ');
}

function UncollectedRexRow({ item, position, onPress, onAdd, onRemove }: Props) {
  return (
    <View className="px-4">
      <TouchableOpacity
        activeOpacity={onPress ? 0.7 : 1}
        onPress={onPress}
        disabled={!onPress}
        className={cn(
          'min-w-0 flex-row items-center gap-3 border-x border-border bg-card px-4 py-3',
          position.first ? 'rounded-t-xl border-t' : 'border-t',
          position.last && 'rounded-b-xl border-b',
        )}
      >
        <RexCoverThumbnail rec={item} className="h-12 w-12 flex-shrink-0 rounded-lg" />
        <View className="min-w-0 flex-1">
          <Text className="text-[15px] font-semibold text-foreground" numberOfLines={1}>
            {item.title}
          </Text>
          <Text className="mt-0.5 text-xs capitalize text-muted-foreground" numberOfLines={1}>
            {metaLine(item)}
          </Text>
        </View>
        <View className="flex-row items-center gap-3">
          <RowActionPill
            icon={Plus}
            label="Add"
            accessibilityLabel={`Add ${item.title} to a collection`}
            onPress={onAdd}
          />
          <RemoveIconButton onPress={onRemove} />
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default UncollectedRexRow;
