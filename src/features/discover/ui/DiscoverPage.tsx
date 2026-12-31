import React, { useState } from 'react';
import { View } from 'react-native';
import { DISCOVER_TAB, type DiscoverTab } from '~/features/discover/config/tabs';
import { useBrowseFilters } from '~/features/discover/hooks/useBrowseFilters';
import { useSearchFilters } from '~/features/discover/hooks/useSearchFilters';
import DiscoverCollectionsTab from '~/features/discover/ui/collections/DiscoverCollectionsTab';
import DiscoverLatestRexTab from '~/features/discover/ui/feed/DiscoverLatestRexTab';
import DiscoverRexRequestsTab from '~/features/discover/ui/rex-request/DiscoverRexRequestsTab';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';

type DiscoverPageProps = {
  onRecommendationPress?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
  onUserPress?: (userId: string) => void;
  onCreateRex?: () => void;
  onCreateRexRequest?: () => void;
  onOpenRexRequest?: (requestId: string) => void;
  onOpenCollection?: (collectionId: string) => void;
};

const DiscoverPage = ({
  onRecommendationPress,
  onUserPress,
  onCreateRex,
  onCreateRexRequest,
  onOpenRexRequest,
  onOpenCollection,
}: DiscoverPageProps) => {
  const [activeTab, setActiveTab] = useState<DiscoverTab>(DISCOVER_TAB.latestRex);
  const latestRexFilters = useBrowseFilters();
  const latestRexSearchFilters = useSearchFilters();
  const rexRequestFilters = useBrowseFilters();

  return (
    <View className="flex-1">
      {activeTab === DISCOVER_TAB.latestRex ? (
        <DiscoverLatestRexTab
          filters={latestRexFilters}
          searchFilters={latestRexSearchFilters}
          onChangeTab={setActiveTab}
          onRecommendationPress={onRecommendationPress}
          onUserPress={onUserPress}
          onCreateRex={onCreateRex}
        />
      ) : null}

      {activeTab === DISCOVER_TAB.rexRequest ? (
        <DiscoverRexRequestsTab
          filters={rexRequestFilters}
          onChangeTab={setActiveTab}
          onCreateRexRequest={onCreateRexRequest}
          onOpenRexRequest={onOpenRexRequest}
        />
      ) : null}

      {activeTab === DISCOVER_TAB.collections ? (
        <DiscoverCollectionsTab onChangeTab={setActiveTab} onOpenCollection={onOpenCollection} />
      ) : null}
    </View>
  );
};

export default DiscoverPage;
