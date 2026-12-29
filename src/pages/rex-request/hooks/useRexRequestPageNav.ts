import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { TAB, type Tab } from '~/shared/config/mainTabs';
import { toRexRoute, toUserRoute } from '~/shared/config/routes';
import { openMainTab } from '~/shared/lib/mainTab';
import { useOriginTab } from '~/shared/hooks/useOriginTab';
import { openCreateRexRequest } from '~/shared/lib/navigation/rexRequest';
import type { RecommendationOpenOptions } from '~/shared/types/recommendation';

export function useRexRequestPageNav() {
  const router = useRouter();
  const currentTab = useOriginTab(TAB.discover);

  const closeRexRequest = useCallback(() => {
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
      router.push(toUserRoute(userId));
    },
    [router],
  );

  const openRex = useCallback(
    (rexId: string, options?: RecommendationOpenOptions) => {
      router.push(toRexRoute(rexId, { ...options, tab: currentTab }));
    },
    [router, currentTab],
  );

  const openEditRexRequest = useCallback(
    (requestId: string) => {
      openCreateRexRequest(router, { editRequestId: requestId });
    },
    [router],
  );

  return {
    router,
    currentTab,
    closeRexRequest,
    goToDiscover,
    changeTab,
    openUser,
    openRex,
    openEditRexRequest,
  };
}
