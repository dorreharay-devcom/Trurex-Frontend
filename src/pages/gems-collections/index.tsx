import React from 'react';
import { useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import GemsAllCollections from '~/features/gems/ui/GemsAllCollections';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes } from '~/shared/config/routes';
import { openCollection } from '~/shared/lib/navigation/openCollection';

function GemsCollectionsPage() {
  const router = useRouter();

  return (
    <SheetPage
      currentTab={TAB.faves}
      onClose={() => (router.canGoBack() ? router.back() : router.replace(Routes.Gems))}
    >
      {(close) => (
        <>
          <DetailTopBar onBack={close} title="Collections" />
          <GemsAllCollections
            onOpenCollection={(collectionId) => openCollection(router, collectionId)}
            onCreateCollection={close}
          />
        </>
      )}
    </SheetPage>
  );
}

export default function ProtectedGemsCollectionsPage() {
  return (
    <ProtectedRoute>
      <GemsCollectionsPage />
    </ProtectedRoute>
  );
}
