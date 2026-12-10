import React from 'react';
import { View } from 'react-native';
import ResponsiveGrid from '~/shared/ui/layout/ResponsiveGrid';
import { LoadMoreButton } from '~/shared/ui/primitives/LoadMoreButton';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import WishListItemCard from '~/features/wish-list/ui/card/WishListItemCard';
import WishListEmpty from '~/features/wish-list/ui/gems-section/WishListEmpty';
import type { MyWishListState } from '~/features/wish-list/hooks/useMyWishList';
import type { WishListItemRow } from '~/features/wish-list/api/types';

const SKELETON_KEYS = ['a', 'b'];

type Props = {
  state: MyWishListState;
  items: WishListItemRow[];
  onOpenItem: (item: WishListItemRow) => void;
  onTriedThis: (item: WishListItemRow) => void;
};

function WishListOwnList({ state, items, onOpenItem, onTriedThis }: Props) {
  if (state.loading) {
    return (
      <ResponsiveGrid
        items={SKELETON_KEYS}
        keyOf={(key) => key}
        renderItem={() => <View className="h-56 w-full rounded-2xl bg-border/40" />}
      />
    );
  }

  if (items.length === 0) return <WishListEmpty isError={state.isError} onRetry={state.retry} />;

  return (
    <>
      <ResponsiveGrid
        items={items}
        keyOf={(item) => item.id}
        renderItem={(item, width) => (
          <WishListItemCard
            item={item}
            width={width}
            onPress={() => onOpenItem(item)}
            onTriedThis={() => onTriedThis(item)}
          />
        )}
      />
      {state.isFetchNextPageError ? (
        <QueryListFooter isError onRetry={state.fetchNextPage} />
      ) : (
        <LoadMoreButton
          visible={state.hasNextPage}
          loading={state.isFetchingNextPage}
          onPress={state.fetchNextPage}
        />
      )}
    </>
  );
}

export default WishListOwnList;
