import React, { useCallback } from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ProtectedRoute from '~/features/auth/ui/ProtectedRoute';
import CircleDetailScreen from '~/features/circles/ui/detail/CircleDetailScreen';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';
import { Routes, toUserRoute } from '~/shared/config/routes';
import { parseOptionalRouteId } from '~/shared/lib/navigation/routeIds';

function CircleDetailRoute() {
  const router = useRouter();
  const { id: rawId } = useLocalSearchParams<{ id: string }>();
  const circleId = parseOptionalRouteId(rawId);

  const onClose = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(Routes.Circles);
  }, [router]);

  return (
    <SheetPage currentTab={TAB.circles} onClose={onClose}>
      {(close) =>
        circleId ? (
          <CircleDetailScreen
            circleId={circleId}
            onBack={close}
            onUserPress={(userId) => router.push(toUserRoute(userId))}
          />
        ) : (
          <>
            <DetailTopBar onBack={close} />
            <View className="flex-1 items-center justify-center gap-2 px-8">
              <Text className="text-lg font-semibold text-foreground">Circle not found</Text>
              <Text className="text-center text-sm text-muted-foreground">
                This link is invalid or the circle may have been removed.
              </Text>
            </View>
          </>
        )
      }
    </SheetPage>
  );
}

export default function ProtectedCircleDetailRoute() {
  return (
    <ProtectedRoute>
      <CircleDetailRoute />
    </ProtectedRoute>
  );
}
