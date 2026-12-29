import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { TAB, type Tab } from '~/shared/config/mainTabs';
import { toRexRoute } from '~/shared/config/routes';
import { openMainTab } from '~/shared/lib/mainTab';
import { useOriginTab } from '~/shared/hooks/useOriginTab';

export function useBusinessPageNav() {
  const router = useRouter();
  const currentTab = useOriginTab(TAB.discover);

  const goBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    openMainTab(router, currentTab);
  }, [router, currentTab]);

  const goToDiscover = useCallback(() => {
    openMainTab(router, TAB.discover);
  }, [router]);

  const openRex = useCallback(
    (rexId: string) => {
      router.push(toRexRoute(rexId, { tab: currentTab }));
    },
    [router, currentTab],
  );

  const changeTab = useCallback(
    (tab: Tab) => {
      openMainTab(router, tab);
    },
    [router],
  );

  return { currentTab, goBack, goToDiscover, openRex, changeTab };
}
