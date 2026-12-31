import React from 'react';
import { useRouter } from 'expo-router';
import GemsPage from '~/features/gems/ui/GemsPage';
import { TAB } from '~/shared/config/mainTabs';
import { openCreateRex } from '~/features/rex-create/lib/navigation';
import { openRecommendation, openRex } from '~/shared/lib/navigation/rex';
import { openCollection } from '~/shared/lib/navigation/openCollection';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import {
  openUserWishList,
  openWishListItem,
  openWishListWizard,
} from '~/features/wish-list/lib/navigation';

export default function GemsScreen() {
  const router = useRouter();
  const { activeProfileId } = useAccountMode();
  return (
    <GemsPage
      onRecommendationPress={(rec, options) => openRecommendation(router, rec, TAB.faves, options)}
      onOpenCollection={(collectionId) => openCollection(router, collectionId, TAB.faves)}
      onOpenWishListWizard={(prefill) => openWishListWizard(router, prefill)}
      onOpenWishListItem={(item, isOwner) => openWishListItem(router, item, isOwner, TAB.faves)}
      onNavigateToCreateRex={(source) => openCreateRex(router, { prefill: source })}
      onOpenRexId={(rexId) => openRex(router, rexId, TAB.faves)}
      onOpenFullWishList={() => {
        if (activeProfileId) openUserWishList(router, activeProfileId, TAB.faves);
      }}
    />
  );
}
