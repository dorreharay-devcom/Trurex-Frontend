import React from 'react';
import { useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import { getLegalDocumentRoute } from '~/features/auth/lib/openLegalDocument';
import SettingsScreen from '~/features/settings/ui/SettingsScreen';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes } from '~/shared/config/routes';

function SettingsPage() {
  const router = useRouter();

  return (
    <SheetPage
      currentTab={TAB.profile}
      onClose={() => (router.canGoBack() ? router.back() : router.replace(Routes.Profile))}
    >
      {(close) => (
        <>
          <DetailTopBar onBack={close} title="Settings" />
          <SettingsScreen
            onOpenEditProfile={() => router.push(Routes.ProfileEdit)}
            onOpenBlockedUsers={() => router.push(Routes.ProfileBlocked)}
            onOpenInviteFriends={() => router.push(Routes.Referrals)}
            onOpenLegal={(kind) => router.push(getLegalDocumentRoute(kind))}
            onAccountDeleted={close}
          />
        </>
      )}
    </SheetPage>
  );
}

export default function ProtectedSettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsPage />
    </ProtectedRoute>
  );
}
