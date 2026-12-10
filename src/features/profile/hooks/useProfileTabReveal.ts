import { useCallback, useState } from 'react';
import type { ProfileTab } from '~/features/profile/config/tabs';

const REVEAL_STEP: Record<ProfileTab, number> = {
  recs: 6,
  collections: 6,
  rexRequests: 3,
};

type Args = {
  activeTab: ProfileTab;
  loadedCount: number;
  hasNextPage: boolean;
  loadMore: () => void;
};

export function useProfileTabReveal({ activeTab, loadedCount, hasNextPage, loadMore }: Args) {
  const [limits, setLimits] = useState(REVEAL_STEP);
  const limit = limits[activeTab];
  const canShowMore = loadedCount > limit || hasNextPage;

  const showMore = useCallback(() => {
    const next = limit + REVEAL_STEP[activeTab];
    setLimits((prev) => ({ ...prev, [activeTab]: next }));
    if (next >= loadedCount && hasNextPage) loadMore();
  }, [activeTab, limit, loadedCount, hasNextPage, loadMore]);

  return { limit, canShowMore, showMore };
}
