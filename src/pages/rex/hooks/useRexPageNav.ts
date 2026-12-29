import { useCallback } from 'react';
import { useNavigation, useRouter } from 'expo-router';
import type { NavigationState } from '@react-navigation/native';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { TAB, type Tab } from '~/shared/config/mainTabs';
import { Routes, toBusinessRoute, toRexRoute, toUserRoute } from '~/shared/config/routes';
import { openMainTab } from '~/shared/lib/mainTab';
import { useOriginTab } from '~/shared/hooks/useOriginTab';
import type { RecommendationOpenOptions } from '~/shared/types/recommendation';

function isPreviousRouteUserProfile(state: NavigationState | undefined, userId: string): boolean {
  const previous = state?.routes[state.index - 1];
  const params = previous?.params as { userId?: string } | undefined;
  return previous?.name === 'user/[userId]' && params?.userId === userId;
}

export function useRexPageNav() {
  const router = useRouter();
  const currentTab = useOriginTab(TAB.discover);
  const navigation = useNavigation();
  const { activeProfileId: currentUserId } = useAccountMode();

  const closeRex = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    openMainTab(router, currentTab);
  }, [router, currentTab]);

  const goToDiscover = useCallback(() => {
    openMainTab(router, TAB.discover);
  }, [router]);

  const changeTab = useCallback(
    (tab: Tab) => {
      openMainTab(router, tab);
    },
    [router],
  );

  const openUser = useCallback(
    (userId: string) => {
      if (userId === currentUserId) {
        router.dismissTo(Routes.Profile);
        return;
      }
      router.push(toUserRoute(userId));
    },
    [router, currentUserId],
  );

  const openAuthor = useCallback(
    (authorId: string) => {
      if (authorId === currentUserId) {
        router.dismissTo(Routes.Profile);
        return;
      }
      const returnsToAuthor = isPreviousRouteUserProfile(navigation.getState(), authorId);
      closeRex();
      if (!returnsToAuthor) router.push(toUserRoute(authorId));
    },
    [router, navigation, currentUserId, closeRex],
  );

  const openRex = useCallback(
    (rexId: string, options?: RecommendationOpenOptions) => {
      router.push(toRexRoute(rexId, { ...options, tab: currentTab }));
    },
    [router, currentTab],
  );

  const openBusinessPage = useCallback(
    (rexId: string) => {
      router.push(toBusinessRoute(rexId, currentTab));
    },
    [router, currentTab],
  );

  return {
    router,
    currentTab,
    closeRex,
    goToDiscover,
    changeTab,
    openUser,
    openAuthor,
    openRex,
    openBusinessPage,
  };
}
