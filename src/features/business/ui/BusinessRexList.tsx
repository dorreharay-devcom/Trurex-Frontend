import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { FlashList, type ListRenderItem } from '@shopify/flash-list';
import BusinessRexCard, {
  BUSINESS_REX_CARD_HEIGHT,
  BUSINESS_REX_CARD_WIDTH,
} from '~/features/business/ui/BusinessRexCard';
import { LoadMoreButton } from '~/shared/ui/primitives/LoadMoreButton';
import type { PlaceRexRow } from '~/features/business/types/placeRex';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const ROW_CONTENT_STYLE = { paddingBottom: 4 };
const CARD_GAP_STYLE = { marginLeft: 12 };
const EMPTY_CARD_HEIGHT = 280;
const SKELETON_COUNT = 3;

function rowKey(row: PlaceRexRow): string {
  return row.id;
}

function BusinessRexEmptyCard() {
  return (
    <View
      style={{ width: BUSINESS_REX_CARD_WIDTH, height: EMPTY_CARD_HEIGHT }}
      className="items-center justify-center rounded-2xl border border-border bg-border/30"
    >
      <Text className="text-sm text-muted-foreground">No content added</Text>
    </View>
  );
}

export function BusinessRexListSkeleton() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-3 pb-1"
    >
      {Array.from({ length: SKELETON_COUNT }, (_, i) => (
        <Skeleton
          key={i}
          style={{ width: BUSINESS_REX_CARD_WIDTH, height: BUSINESS_REX_CARD_HEIGHT }}
          className="rounded-2xl bg-border/40"
        />
      ))}
    </ScrollView>
  );
}

type Props = {
  rows: PlaceRexRow[];
  categoryIcon?: string | null;
  isInitialLoading: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  onOpenRex: (rexId: string) => void;
};

function BusinessRexList({
  rows,
  categoryIcon,
  isInitialLoading,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  onOpenRex,
}: Props) {
  if (isInitialLoading) {
    return <BusinessRexListSkeleton />;
  }

  if (rows.length === 0) {
    return <BusinessRexEmptyCard />;
  }

  const renderCard: ListRenderItem<PlaceRexRow> = ({ item, index }) => (
    <View style={index > 0 ? CARD_GAP_STYLE : undefined}>
      <BusinessRexCard row={item} categoryIcon={categoryIcon} onPress={() => onOpenRex(item.id)} />
    </View>
  );

  return (
    <View>
      <FlashList
        horizontal
        data={rows}
        keyExtractor={rowKey}
        renderItem={renderCard}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={ROW_CONTENT_STYLE}
      />
      <LoadMoreButton visible={hasNextPage} loading={isFetchingNextPage} onPress={onLoadMore} />
    </View>
  );
}

export default BusinessRexList;
