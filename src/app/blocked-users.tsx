import React, { useCallback } from 'react';
import { useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import BlockedUsersPanel from '~/features/profile/ui/BlockedUsersPanel';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes } from '~/shared/config/routes';

function BlockedUsersScreen() {
  const router = useRouter();

  const onClose = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(Routes.ProfileEdit);
  }, [router]);

  return (
    <SheetPage currentTab={TAB.profile} onClose={onClose}>
      {(close) => (
        <>
          <DetailTopBar onBack={close} title="Blocked users" />
          <BlockedUsersPanel />
        </>
      )}
    </SheetPage>
  );
}

export default function ProtectedBlockedUsersScreen() {
  return (
    <ProtectedRoute>
      <BlockedUsersScreen />
    </ProtectedRoute>
  );
}
