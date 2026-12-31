import React, { useCallback } from 'react';
import { View } from 'react-native';
import { Tabs, usePathname, useRouter } from 'expo-router';
import { useOpenMyBusinessPage } from '~/features/business-account/hooks/useOpenMyBusinessPage';
import { tabFromPathname } from '~/shared/config/mainTabs';
import { Routes, toUserRoute } from '~/shared/config/routes';
import { openCreateRex } from '~/features/rex-create/lib/navigation';
import { openRex } from '~/shared/lib/navigation/rex';
import { openRexRequest } from '~/shared/lib/navigation/rexRequest';
import { openMainTab } from '~/shared/lib/mainTab';
import { Theme } from '~/shared/theme/Theme';
import { useCompactLayout } from '~/shared/hooks/useCompactLayout';
import { useKeyboardVisible } from '~/shared/hooks/useKeyboardVisible';
import Header from '~/widgets/Header';
import TabBar from '~/widgets/TabBar';
import FrozenAccountBanner from '~/pages/home/ui/FrozenAccountBanner';
import OfflineBanner from '~/pages/home/ui/OfflineBanner';
import AddRexFab from '~/pages/home/ui/AddRexFab';
import { AddRexFabChromeProvider, useAddRexFabVisible } from '~/pages/home/ui/addRexFabChrome';
import { StickyChromeLayout } from '~/pages/home/ui/StickyChromeLayout';
import type { RecommendationOpenOptions } from '~/shared/types/recommendation';

function MainTabsChrome() {
  const router = useRouter();
  const pathname = usePathname();
  const currentTab = tabFromPathname(pathname);
  const fabVisible = useAddRexFabVisible();
  const compact = useCompactLayout();
  const keyboardVisible = useKeyboardVisible();

  const changeTab = useCallback(
    (tab: typeof currentTab) => {
      openMainTab(router, tab);
    },
    [router],
  );

  const onRexPress = useCallback(
    (rexId: string, options?: RecommendationOpenOptions) => {
      openRex(router, rexId, currentTab, options);
    },
    [router, currentTab],
  );

  const onUserPress = useCallback(
    (userId: string) => {
      router.push(toUserRoute(userId));
    },
    [router],
  );

  const onRexRequestPress = useCallback(
    (requestId: string) => {
      openRexRequest(router, requestId, currentTab);
    },
    [router, currentTab],
  );

  const onAddPress = useCallback(() => {
    openCreateRex(router);
  }, [router]);

  const onReferralsPress = useCallback(() => {
    router.push(Routes.Referrals);
  }, [router]);

  const openMyBusinessPage = useOpenMyBusinessPage();
  const onMyBusinessPagePress = useCallback(() => {
    void openMyBusinessPage();
  }, [openMyBusinessPage]);

  const tabBar = <TabBar currentTab={currentTab} onTabChange={changeTab} />;

  return (
    <View className="min-h-0 flex-1 bg-background">
      <StickyChromeLayout
        topChrome={
          <>
            <Header
              onAddPress={onAddPress}
              onUserPress={onUserPress}
              onRexPress={onRexPress}
              onRexRequestPress={onRexRequestPress}
              onReferralsPress={onReferralsPress}
              onMyBusinessPagePress={onMyBusinessPagePress}
            />
            {compact ? null : tabBar}
            <OfflineBanner />
            <FrozenAccountBanner />
          </>
        }
        bottomChrome={compact && !keyboardVisible ? tabBar : null}
      >
        <Tabs
          initialRouteName="discover"
          tabBar={() => null}
          screenOptions={{
            headerShown: false,
            freezeOnBlur: true,
            lazy: true,
            sceneStyle: {
              flex: 1,
              backgroundColor: Theme.colors.background,
            },
          }}
        >
          <Tabs.Screen name="index" options={{ href: null }} />
          <Tabs.Screen name="discover" options={{ title: 'Discover' }} />
          <Tabs.Screen name="gems" options={{ title: 'Gems' }} />
          <Tabs.Screen name="circles" options={{ title: 'Circles' }} />
          <Tabs.Screen name="map" options={{ title: 'Map' }} />
          <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
        </Tabs>
        <AddRexFab visible={fabVisible} onPress={onAddPress} />
      </StickyChromeLayout>
    </View>
  );
}

export default function MainTabsLayout() {
  return (
    <AddRexFabChromeProvider>
      <MainTabsChrome />
    </AddRexFabChromeProvider>
  );
}
