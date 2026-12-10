import React from 'react';
import { useRouter } from 'expo-router';
import GemsPage from '~/features/gems/ui/GemsPage';
import { openCreateRex, openRecommendation, openRex } from '~/shared/lib/navigation/createRex';
import { openCollection } from '~/shared/lib/navigation/openCollection';
import { Routes } from '~/shared/config/routes';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import {
  openUserWishList,
  openWishListItem,
  openWishListWizard,
} from '~/shared/lib/navigation/wishList';

export default function GemsScreen() {
  const router = useRouter();
  const { activeProfileId } = useAccountMode();
  return (
    <GemsPage
      onRecommendationPress={(rec, options) => openRecommendation(router, rec, options)}
      onOpenCollection={(collectionId) => openCollection(router, collectionId)}
      onOpenWishListWizard={(prefill) => openWishListWizard(router, prefill)}
      onOpenWishListItem={(item, isOwner) => openWishListItem(router, item, isOwner)}
      onNavigateToCreateRex={(source) => openCreateRex(router, { prefill: source })}
      onOpenRexId={(rexId) => openRex(router, rexId)}
      onOpenAllCollections={() => router.push(Routes.GemsCollections)}
      onOpenFullWishList={() => {
        if (activeProfileId) openUserWishList(router, activeProfileId);
      }}
    />
  );
}
