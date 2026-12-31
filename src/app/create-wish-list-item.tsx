import React from 'react';
import { useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import { wishListPrefillHandoff } from '~/features/wish-list/lib/wishListPrefillHandoff';
import WishListWizardScreen from '~/features/wish-list/ui/create/WishListWizardScreen';
import { Routes } from '~/shared/config/routes';
import { useHandoff } from '~/shared/hooks/useHandoff';

function CreateWishListItemPage() {
  const router = useRouter();
  const prefill = useHandoff(wishListPrefillHandoff);

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace(Routes.Gems);
  };

  return <WishListWizardScreen onClose={close} prefill={prefill} />;
}

export default function ProtectedCreateWishListItemPage() {
  return (
    <ProtectedRoute>
      <CreateWishListItemPage />
    </ProtectedRoute>
  );
}
