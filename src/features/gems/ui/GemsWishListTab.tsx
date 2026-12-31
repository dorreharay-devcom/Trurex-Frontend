import React from 'react';
import { Text, View } from 'react-native';
import { GEMS_TAB, type GemsTab } from '~/features/gems/config/tabs';
import type { GemsTabCounts } from '~/features/gems/lib/tabs';
import GemsTopChrome from '~/features/gems/ui/GemsTopChrome';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import type { WishListItemRow } from '~/features/wish-list/api/types';
import { useTriedThisDialog } from '~/features/wish-list/hooks/detail/useTriedThisDialog';
import type { MyWishListState } from '~/features/wish-list/hooks/useMyWishList';
import type { ProductBrandRexesState } from '~/features/wish-list/hooks/useProductBrandRexes';
import { productRexWizardPrefill } from '~/features/wish-list/lib/wizardPrefill';
import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';
import TriedThisConfirmDialog from '~/features/wish-list/ui/detail/TriedThisConfirmDialog';
import WishListSection from '~/features/wish-list/ui/gems-section/WishListSection';
import { TabScrollView } from '~/shared/ui/layout/TabScrollView';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';

const noop = () => {};

type Props = {
  counts: GemsTabCounts;
  onChangeTab: (tab: GemsTab) => void;
  wishList: MyWishListState;
  explore: ProductBrandRexesState;
  onOpenWishListWizard?: (prefill: WishListWizardPrefill | null) => void;
  onOpenWishListItem?: (item: WishListItemRow, isOwner: boolean) => void;
  onNavigateToCreateRex?: (source: AddYourOwnRecSource) => void;
  onOpenRexId?: (rexId: string) => void;
  onOpenFullWishList?: () => void;
};

function GemsWishListTab({
  counts,
  onChangeTab,
  wishList,
  explore,
  onOpenWishListWizard,
  onOpenWishListItem,
  onNavigateToCreateRex,
  onOpenRexId,
  onOpenFullWishList,
}: Props) {
  const triedThis = useTriedThisDialog(onNavigateToCreateRex ?? noop);

  return (
    <>
      <TabScrollView refresh={() => Promise.all([wishList.refresh(), explore.refresh()])}>
        <GemsTopChrome activeTab={GEMS_TAB.wishlist} counts={counts} onChangeTab={onChangeTab}>
          <View className="flex-row items-center justify-between">
            <Text accessibilityRole="header" className="font-display text-lg text-foreground">
              My wishlist
            </Text>
            <NewItemButton
              accessibilityLabel="Add a product to your wishlist"
              onPress={() => onOpenWishListWizard?.(null)}
            />
          </View>
        </GemsTopChrome>

        <WishListSection
          ownList={wishList}
          ownItems={wishList.items}
          explore={explore}
          onOpenItem={(item) => onOpenWishListItem?.(item, true)}
          onTriedThis={triedThis.start}
          onSeeAll={() => onOpenFullWishList?.()}
          onAddFromExplore={(row) => onOpenWishListWizard?.(productRexWizardPrefill(row))}
          onOpenExploreRex={(row) => onOpenRexId?.(row.id)}
        />
      </TabScrollView>

      <TriedThisConfirmDialog
        visible={triedThis.confirmOpen}
        onYes={triedThis.confirmYes}
        onNo={triedThis.confirmNo}
        onClose={triedThis.close}
        pending={triedThis.pending}
      />
    </>
  );
}

export default GemsWishListTab;
