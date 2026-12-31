import React from 'react';
import { useRouter } from 'expo-router';
import DiscoverPage from '~/features/discover/ui/DiscoverPage';
import { TAB } from '~/shared/config/mainTabs';
import { toUserRoute } from '~/shared/config/routes';
import { openCreateRex } from '~/features/rex-create/lib/navigation';
import { openRecommendation } from '~/shared/lib/navigation/rex';
import { openCreateRexRequest, openRexRequest } from '~/shared/lib/navigation/rexRequest';
import { openCollection } from '~/shared/lib/navigation/openCollection';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';

export default function DiscoverScreen() {
  const router = useRouter();

  return (
    <DiscoverPage
      onRecommendationPress={(rec: Recommendation, options?: RecommendationOpenOptions) => {
        openRecommendation(router, rec, TAB.discover, options);
      }}
      onUserPress={(userId) => router.push(toUserRoute(userId))}
      onCreateRex={() => openCreateRex(router)}
      onCreateRexRequest={() => openCreateRexRequest(router)}
      onOpenRexRequest={(requestId) => openRexRequest(router, requestId, TAB.discover)}
      onOpenCollection={(collectionId) => openCollection(router, collectionId, TAB.discover)}
    />
  );
}
