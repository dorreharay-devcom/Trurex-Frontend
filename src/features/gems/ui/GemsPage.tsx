import React, { useState } from 'react';
import { View } from 'react-native';
import { GEMS_TAB, type GemsTab } from '~/features/gems/config/tabs';
import { useGemsCollections } from '~/features/gems/hooks/useGemsCollections';
import { useUncollectedRexes } from '~/features/gems/hooks/useUncollectedRexes';
import { gemsTabCounts } from '~/features/gems/lib/tabs';
import GemsCollectionsTab from '~/features/gems/ui/GemsCollectionsTab';
import GemsSavedTab from '~/features/gems/ui/GemsSavedTab';
import GemsWishListTab from '~/features/gems/ui/GemsWishListTab';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import type { WishListItemRow } from '~/features/wish-list/api/types';
import { useMyWishList } from '~/features/wish-list/hooks/useMyWishList';
import { useProductBrandRexes } from '~/features/wish-list/hooks/useProductBrandRexes';
import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';

type GemsPageProps = {
  onRecommendationPress?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
  onOpenCollection?: (collectionId: string) => void;
  onOpenWishListWizard?: (prefill: WishListWizardPrefill | null) => void;
  onOpenWishListItem?: (item: WishListItemRow, isOwner: boolean) => void;
  onNavigateToCreateRex?: (source: AddYourOwnRecSource) => void;
  onOpenRexId?: (rexId: string) => void;
  onOpenFullWishList?: () => void;
};

function GemsPage({
  onRecommendationPress,
  onOpenCollection,
  onOpenWishListWizard,
  onOpenWishListItem,
  onNavigateToCreateRex,
  onOpenRexId,
  onOpenFullWishList,
}: GemsPageProps) {
  const [activeTab, setActiveTab] = useState<GemsTab>(GEMS_TAB.collections);
  const collections = useGemsCollections();
  const uncollected = useUncollectedRexes();
  const wishList = useMyWishList();
  const explore = useProductBrandRexes();
  const counts = gemsTabCounts({ collections, wishList, uncollected });

  return (
    <View className="flex-1">
      {activeTab === GEMS_TAB.collections ? (
        <GemsCollectionsTab
          counts={counts}
          onChangeTab={setActiveTab}
          collections={collections}
          onOpenCollection={onOpenCollection}
        />
      ) : null}

      {activeTab === GEMS_TAB.wishlist ? (
        <GemsWishListTab
          counts={counts}
          onChangeTab={setActiveTab}
          wishList={wishList}
          explore={explore}
          onOpenWishListWizard={onOpenWishListWizard}
          onOpenWishListItem={onOpenWishListItem}
          onNavigateToCreateRex={onNavigateToCreateRex}
          onOpenRexId={onOpenRexId}
          onOpenFullWishList={onOpenFullWishList}
        />
      ) : null}

      {activeTab === GEMS_TAB.saved ? (
        <GemsSavedTab
          counts={counts}
          onChangeTab={setActiveTab}
          uncollected={uncollected}
          onRecommendationPress={onRecommendationPress}
        />
      ) : null}
    </View>
  );
}

export default GemsPage;
