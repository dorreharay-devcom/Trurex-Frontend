import 'react-native-gesture-handler';
import '../../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';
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
import { queryClient, queryPersistOptions } from '~/shared/lib/query/queryClient';
import { track, AnalyticsEvent } from '~/shared/lib/analytics/track';
import { checkForOtaUpdate } from '~/shared/lib/updates/checkForOtaUpdate';
import { Theme } from '~/shared/theme/Theme';
import { FONT_ASSETS } from '~/shared/theme/fonts';
import { setupPushNotifications } from '~/features/push-notifications/lib/setupPushNotifications';
import PushNotificationRoutingBridge from '~/features/push-notifications/ui/PushNotificationRoutingBridge';
import ActingProfileBridge from '~/features/business-account/ui/ActingProfileBridge';
import SavedAccountProfileBridge from '~/features/auth/ui/SavedAccountProfileBridge';
import NotificationsRealtimeBridge from '~/widgets/NotificationsRealtimeBridge';
import { rexScoreTiersQuery } from '~/features/rex-score/hooks/useRexScoreTiers';
import TierUpgradeCelebrationBridge from '~/features/rex-score/ui/TierUpgradeCelebrationBridge';
import { disableMobileSafariInputZoom } from '~/shared/lib/ui/viewport';

setupQueryNetwork();
void setupPushNotifications();
setupAuthAutoRefresh();
disableMobileSafariInputZoom();

export { AppErrorBoundary as ErrorBoundary };

const ROOT_SCREEN_OPTIONS: NativeStackNavigationOptions = {
  headerShown: false,
  contentStyle: { flex: 1, backgroundColor: Theme.colors.background },
  animation: 'none',
};

const MODAL_OPTIONS: NativeStackNavigationOptions = {
  presentation: 'transparentModal',
  animation: 'none',
  contentStyle: { flex: 1, backgroundColor: 'transparent' },
};

const WIZARD_MODAL_OPTIONS: NativeStackNavigationOptions = {
  ...MODAL_OPTIONS,
  gestureEnabled: false,
};

const MODAL_SCREENS: Readonly<Record<string, NativeStackNavigationOptions>> = {
  create: WIZARD_MODAL_OPTIONS,
  'create-rex-request': WIZARD_MODAL_OPTIONS,
  'create-wish-list-item': WIZARD_MODAL_OPTIONS,
  'rex/[rexId]': MODAL_OPTIONS,
  'business/[rexId]': { ...MODAL_OPTIONS, title: 'Business Page' },
  'edit-profile': MODAL_OPTIONS,
  'blocked-users': MODAL_OPTIONS,
  'circle/[id]': MODAL_OPTIONS,
  referrals: MODAL_OPTIONS,
  'profile-items/[userId]/[section]': MODAL_OPTIONS,
  'connections/[userId]/[tab]': MODAL_OPTIONS,
  settings: MODAL_OPTIONS,
  'collection/[id]': MODAL_OPTIONS,
  'rex-request/[id]': MODAL_OPTIONS,
  'wish-list-item/[itemId]': MODAL_OPTIONS,
  terms: MODAL_OPTIONS,
  privacy: MODAL_OPTIONS,
  'community-guidelines': MODAL_OPTIONS,
};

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
    void queryClient.prefetchQuery(rexScoreTiersQuery);
  }, [booting, user]);

  return null;
}

export default function RootLayout() {
  const [loaded] = useFonts(FONT_ASSETS);

  if (!loaded) return <BrandBootLoader />;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PersistQueryClientProvider client={queryClient} persistOptions={queryPersistOptions}>
        <SafeAreaProvider style={{ flex: 1, backgroundColor: Theme.colors.background }}>
          <AuthProvider>
            <BootstrapEffects />
            <ActingProfileBridge />
            <SavedAccountProfileBridge />
            <NotificationsRealtimeBridge />
            <PushNotificationRoutingBridge />
            <TierUpgradeCelebrationBridge />
            <Stack screenOptions={ROOT_SCREEN_OPTIONS}>
              {Object.entries(MODAL_SCREENS).map(([name, options]) => (
                <Stack.Screen key={name} name={name} options={options} />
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
