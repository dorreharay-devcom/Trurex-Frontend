import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CreateScreen } from '~/features/rex-create';
import { createPrefillHandoff } from '~/features/rex-create/lib/createPrefillHandoff';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import { Routes } from '~/shared/config/routes';
import { useHandoff } from '~/shared/hooks/useHandoff';
import { parseOptionalRouteId } from '~/shared/lib/navigation/routeIds';

function CreatePage() {
  const router = useRouter();
  const raw = useLocalSearchParams<{ edit?: string | string[] }>();
  const editRexId = parseOptionalRouteId(raw.edit);
  const prefill = useHandoff(createPrefillHandoff);

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace(Routes.Main);
  };

  return <CreateScreen onClose={close} addYourOwnPrefill={prefill} editRexId={editRexId} />;
}

export default function ProtectedCreatePage() {
  return (
    <ProtectedRoute>
      <CreatePage />
    </ProtectedRoute>
  );
}
