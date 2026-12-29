import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { TAB, type Tab } from '~/shared/config/mainTabs';
import { toRexRoute } from '~/shared/config/routes';
import { useOriginTab } from '~/shared/hooks/useOriginTab';
import { openMainTab } from '~/shared/lib/mainTab';
import type { RecommendationOpenOptions } from '~/shared/types/recommendation';

export function useWishListItemPageNav() {
  const router = useRouter();
  const currentTab = useOriginTab(TAB.faves);

  const closeItem = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    openMainTab(router, currentTab);
  }, [router, currentTab]);

  const goToGems = useCallback(() => {
    openMainTab(router, TAB.faves);
  }, [router]);

  const changeTab = useCallback(
    (tab: Tab) => {
      openMainTab(router, tab);
    },
    [router],
  );

  const openRex = useCallback(
    (rexId: string, options?: RecommendationOpenOptions) => {
      router.push(toRexRoute(rexId, { ...options, tab: currentTab }));
    },
    [router, currentTab],
  );

  return { router, currentTab, closeItem, goToGems, changeTab, openRex };
}
