import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import WishListItemRow from '~/features/wish-list/ui/card/WishListItemRow';
import WishListEmpty from '~/features/wish-list/ui/gems-section/WishListEmpty';
import type { MyWishListState } from '~/features/wish-list/hooks/useMyWishList';
import type { WishListItemRow as WishListItemRowData } from '~/features/wish-list/api/types';
import { Theme } from '~/shared/theme/Theme';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const PREVIEW_COUNT = 3;
const SKELETON_KEYS = ['a', 'b', 'c'];

type Props = {
  state: MyWishListState;
  items: WishListItemRowData[];
  onOpenItem: (item: WishListItemRowData) => void;
  onTriedThis: (item: WishListItemRowData) => void;
  onSeeAll: () => void;
};

function WishListOwnList({ state, items, onOpenItem, onTriedThis, onSeeAll }: Props) {
  if (state.loading) {
    return (
      <View className="gap-2">
        {SKELETON_KEYS.map((key) => (
          <Skeleton key={key} className="h-16 rounded-xl bg-border/40" />
        ))}
      </View>
    );
  }

  if (items.length === 0) return <WishListEmpty isError={state.isError} onRetry={state.retry} />;

  const hasMore = items.length > PREVIEW_COUNT || state.hasNextPage;

  return (
    <View className="overflow-hidden rounded-xl border border-border bg-card">
      {items.slice(0, PREVIEW_COUNT).map((item, index) => (
        <WishListItemRow
          key={item.id}
          item={item}
          grouped
          divider={index > 0}
          onPress={() => onOpenItem(item)}
          onTriedThis={() => onTriedThis(item)}
        />
      ))}
      {hasMore ? (
        <Pressable
          onPress={onSeeAll}
          accessibilityRole="button"
          className="flex-row items-center justify-center gap-1 border-t border-border py-3 active:opacity-70"
        >
          <Text className="text-sm font-semibold text-accent-foreground">
            {state.hasNextPage ? 'See all' : `See all ${items.length}`}
          </Text>
          <ChevronRight size={16} color={Theme.colors.accentForeground} />
        </Pressable>
      ) : null}
    </View>
  );
}

export default WishListOwnList;
