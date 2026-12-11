import React from 'react';
import { View } from 'react-native';
import ExploreProductsSection from '~/features/wish-list/ui/gems-section/ExploreProductsSection';
import WishListOwnList from '~/features/wish-list/ui/gems-section/WishListOwnList';
import type { MyWishListState } from '~/features/wish-list/hooks/useMyWishList';
import type { ProductBrandRexesState } from '~/features/wish-list/hooks/useProductBrandRexes';
import type { ProductBrandRexRow, WishListItemRow } from '~/features/wish-list/api/types';

export type WishListSectionProps = {
  ownList: MyWishListState;
  ownItems: WishListItemRow[];
  explore: ProductBrandRexesState;
  onOpenItem: (item: WishListItemRow) => void;
  onTriedThis: (item: WishListItemRow) => void;
  onSeeAll: () => void;
  onAddFromExplore: (row: ProductBrandRexRow) => void;
  onOpenExploreRex: (row: ProductBrandRexRow) => void;
};

function WishListSection({
  ownList,
  ownItems,
  explore,
  onOpenItem,
  onTriedThis,
  onSeeAll,
  onAddFromExplore,
  onOpenExploreRex,
}: WishListSectionProps) {
  return (
    <View className="gap-8 px-4">
      <WishListOwnList
        state={ownList}
        items={ownItems}
        onOpenItem={onOpenItem}
        onTriedThis={onTriedThis}
        onSeeAll={onSeeAll}
      />
      <ExploreProductsSection
        explore={explore}
        onAddToWishList={onAddFromExplore}
        onOpenRex={onOpenExploreRex}
      />
    </View>
  );
}

export default WishListSection;
