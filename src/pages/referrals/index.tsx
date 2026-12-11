import React from 'react';
import { useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import ReferralsScreen from '~/features/referrals/ui/ReferralsScreen';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes, toUserRoute } from '~/shared/config/routes';

function ReferralsPage() {
  const router = useRouter();

  return (
    <SheetPage
      currentTab={TAB.profile}
      onClose={() => (router.canGoBack() ? router.back() : router.replace(Routes.Profile))}
    >
      {(close) => (
        <>
          <DetailTopBar onBack={close} />
          <ReferralsScreen onUserPress={(userId) => router.push(toUserRoute(userId))} />
        </>
      )}
    </SheetPage>
  );
}

export default function ProtectedReferralsPage() {
  return (
    <ProtectedRoute>
      <ReferralsPage />
    </ProtectedRoute>
  );
}
