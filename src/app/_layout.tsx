import 'react-native-gesture-handler';
import '../../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '~/features/auth/providers';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { useFonts } from 'expo-font';
import { AppToast } from '~/shared/ui/toast/AppToast';
import BrandBootLoader from '~/shared/ui/shell/BrandBootLoader';
import AppErrorBoundary from '~/shared/ui/shell/AppErrorBoundary';
import { setupQueryNetwork } from '~/shared/lib/query/setupQueryNetwork';
import { setupAuthAutoRefresh } from '~/shared/api/client';
import { queryClient, queryPersister } from '~/shared/lib/query/queryClient';
import { track, AnalyticsEvent } from '~/shared/lib/analytics/track';
import { checkForOtaUpdate } from '~/shared/lib/updates/checkForOtaUpdate';
import { Theme } from '~/shared/theme/Theme';
import { setupPushNotifications } from '~/features/push-notifications/lib/setupPushNotifications';
import PushNotificationRoutingBridge from '~/features/push-notifications/ui/PushNotificationRoutingBridge';
import ActingProfileBridge from '~/features/business-account/ui/ActingProfileBridge';
import SavedAccountProfileBridge from '~/features/auth/ui/SavedAccountProfileBridge';
import NotificationsRealtimeBridge from '~/widgets/NotificationsRealtimeBridge';
import { fetchRexScoreTiers } from '~/features/rex-score/api/rexScoreTiersApi';
import { REX_SCORE_TIERS_QUERY_KEY } from '~/shared/config/queryKeys';
import TierUpgradeCelebrationBridge from '~/features/rex-score/ui/TierUpgradeCelebrationBridge';
import { disableMobileSafariInputZoom } from '~/shared/lib/ui/viewport';

setupQueryNetwork();
void setupPushNotifications();
setupAuthAutoRefresh();
disableMobileSafariInputZoom();

export { AppErrorBoundary as ErrorBoundary };

const LEGAL_DOCUMENT_SCREENS = ['terms', 'privacy', 'community-guidelines'] as const;

function AuthBootGate() {
  const { booting } = useAuth();
  if (!booting) return null;
  return <BrandBootLoader />;
}

function BootstrapEffects() {
  const { user, booting } = useAuth();

  useEffect(() => {
    track(AnalyticsEvent.AppOpened);
    void checkForOtaUpdate();
  }, []);

  useEffect(() => {
    if (booting || !user) return;
    void queryClient.prefetchQuery({
      queryKey: REX_SCORE_TIERS_QUERY_KEY,
      queryFn: fetchRexScoreTiers,
      staleTime: 24 * 60 * 60_000,
    });
  }, [booting, user]);

  return null;
}

export default function RootLayout() {
  const [loaded] = useFonts({
    'HankenGrotesk-Light': require('@assets/fonts/HankenGrotesk-Light.ttf'),
    'HankenGrotesk-Regular': require('@assets/fonts/HankenGrotesk-Regular.ttf'),
    'HankenGrotesk-Medium': require('@assets/fonts/HankenGrotesk-Medium.ttf'),
    'HankenGrotesk-SemiBold': require('@assets/fonts/HankenGrotesk-SemiBold.ttf'),
    'HankenGrotesk-Bold': require('@assets/fonts/HankenGrotesk-Bold.ttf'),
    'HankenGrotesk-ExtraBold': require('@assets/fonts/HankenGrotesk-ExtraBold.ttf'),
  });

  if (!loaded) return <BrandBootLoader />;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister: queryPersister,
          maxAge: 24 * 60 * 60_000,
          buster: 'rex-videos',
          dehydrateOptions: {
            shouldDehydrateQuery: (query) => query.state.status === 'success',
          },
        }}
      >
        <SafeAreaProvider style={{ flex: 1, backgroundColor: Theme.colors.background }}>
          <AuthProvider>
            <BootstrapEffects />
            <ActingProfileBridge />
            <SavedAccountProfileBridge />
            <NotificationsRealtimeBridge />
            <PushNotificationRoutingBridge />
            <TierUpgradeCelebrationBridge />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { flex: 1, backgroundColor: Theme.colors.background },
                animation: 'none',
              }}
            >
              <Stack.Screen
                name="create"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                  gestureEnabled: false,
                }}
              />
              <Stack.Screen
                name="create-rex-request"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                  gestureEnabled: false,
                }}
              />
              <Stack.Screen
                name="create-wish-list-item"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                  gestureEnabled: false,
                }}
              />
              <Stack.Screen
                name="rex/[rexId]"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="business/[rexId]"
                options={{
                  title: 'Business Page',
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="edit-profile"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="blocked-users"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="circle/[id]"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="referrals"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="profile-items/[userId]/[section]"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="connections/[userId]/[tab]"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="settings"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="collection/[id]"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="rex-request/[id]"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="wish-list-item/[itemId]"
                options={{
                  presentation: 'transparentModal',
                  animation: 'none',
                  contentStyle: { flex: 1, backgroundColor: 'transparent' },
                }}
              />
              {LEGAL_DOCUMENT_SCREENS.map((name) => (
                <Stack.Screen
                  key={name}
                  name={name}
                  options={{
                    presentation: 'transparentModal',
                    animation: 'none',
                    contentStyle: { flex: 1, backgroundColor: 'transparent' },
                  }}
                />
              ))}
            </Stack>
            <AuthBootGate />
            <AppToast />
          </AuthProvider>
        </SafeAreaProvider>
      </PersistQueryClientProvider>
    </GestureHandlerRootView>
  );
}
