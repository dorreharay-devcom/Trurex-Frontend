import React from 'react';
import { Text, View } from 'react-native';
import LocationStat from '~/features/collections/ui/collection-detail/rex-card/LocationStat';
import RatingStat from '~/features/collections/ui/collection-detail/rex-card/RatingStat';
import WebsiteRow from '~/features/collections/ui/collection-detail/rex-card/WebsiteRow';
import { locationWithoutPlaceName } from '~/features/collections/lib/location';
import type { CollectionRexEntry } from '~/features/collections/types/collection';

function RexCardDetails({ item }: { item: CollectionRexEntry }) {
  return (
    <View className="min-w-0 flex-1 gap-1">
      <Text className="text-base font-semibold leading-snug text-foreground" numberOfLines={2}>
        {item.place_name}
      </Text>
      <View className="min-w-0 flex-row items-center gap-2">
        <Text className="shrink text-sm text-muted-foreground" numberOfLines={1}>
          {item.category_name || item.category_code}
        </Text>
        <RatingStat rating={item.rating} />
      </View>
      <WebsiteRow item={item} />
      <LocationStat location={locationWithoutPlaceName(item.location, item.place_name)} />
      {item.recommender_name ? (
        <Text className="text-xs font-medium text-muted-foreground" numberOfLines={1}>
          by {item.recommender_name}
        </Text>
      ) : null}
    </View>
  );
}

export default RexCardDetails;
