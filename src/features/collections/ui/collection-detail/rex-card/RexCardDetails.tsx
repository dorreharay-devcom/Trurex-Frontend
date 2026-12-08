import React from 'react';
import { Text, View } from 'react-native';
import MetaRow from '~/features/collections/ui/collection-detail/rex-card/MetaRow';
import WebsiteRow from '~/features/collections/ui/collection-detail/rex-card/WebsiteRow';
import type { CollectionRexEntry } from '~/features/collections/types/collection';

function RexCardDetails({ item }: { item: CollectionRexEntry }) {
  return (
    <View className="flex-1 min-w-0">
      <Text className="text-base font-semibold leading-snug text-foreground" numberOfLines={2}>
        {item.place_name}
      </Text>
      <Text className="text-sm text-muted-foreground">
        {item.category_name || item.category_code}
      </Text>
      <WebsiteRow item={item} />
      <MetaRow item={item} />
      {!!item.recommender_name && (
        <View className="mt-0.5 min-w-0 flex-row items-center gap-1">
          <Text className="shrink text-xs font-medium text-muted-foreground" numberOfLines={1}>
            Recommended by {item.recommender_name}
          </Text>
        </View>
      )}
    </View>
  );
}

export default RexCardDetails;
