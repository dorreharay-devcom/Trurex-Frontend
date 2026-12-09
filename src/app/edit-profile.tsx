import React, { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import EditProfile from '~/features/profile/ui/EditProfile';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes } from '~/shared/config/routes';
import { MY_PROFILES_QUERY_KEY_ROOT } from '~/shared/config/queryKeys';

function EditProfileScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const onClose = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: MY_PROFILES_QUERY_KEY_ROOT });
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(Routes.Profile);
  }, [queryClient, router]);

  return (
    <SheetPage currentTab={TAB.profile} onClose={onClose}>
      {(close) => (
        <EditProfile
          onClose={close}
          onOpenBlockedUsers={() => router.push(Routes.ProfileBlocked)}
        />
      )}
    </SheetPage>
  );
}

export default function ProtectedEditProfileScreen() {
  return (
    <ProtectedRoute>
      <EditProfileScreen />
    </ProtectedRoute>
  );
}
