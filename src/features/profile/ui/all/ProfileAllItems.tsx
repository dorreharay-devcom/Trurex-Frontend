import React from 'react';
import { View } from 'react-native';
import { useMyCollections } from '~/features/collections/hooks/data/useCollectionQueries';
import CollectionCard from '~/features/collections/ui/CollectionCard';
import { PROFILE_SECTION, type ProfileSection } from '~/features/profile/config/sections';
import { useMyRexes } from '~/features/profile/hooks/data/useMyRexes';
import ProfileRexCard from '~/features/profile/ui/ProfileRexCard';
import ProfileSectionSkeleton from '~/features/profile/ui/skeleton/ProfileSectionSkeleton';
import { useMyRexRequests } from '~/features/rex-requests/hooks/useMyRexRequests';
import RexRequestCard from '~/features/rex-requests/ui/feed/RexRequestCard';
import type { Recommendation } from '~/shared/types/recommendation';
import ProfileAllItemsShell from './ProfileAllItemsShell';
import ResponsiveGrid from '~/shared/ui/layout/ResponsiveGrid';

type Props = {
  section: ProfileSection;
  userId: string;
  isOwnProfile: boolean;
  onRexPress: (rec: Recommendation) => void;
  onOpenCollection: (collectionId: string) => void;
  onOpenRexRequest: (requestId: string) => void;
};

type QueryState = {
  isLoading: boolean;
  isError: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  refetch: () => unknown;
  fetchNextPage: () => void;
};

function shellProps(query: QueryState, count: number, noun: string) {
  return {
    count,
    loading: query.isLoading,
    isError: query.isError,
    emptyLabel: `No ${noun} yet`,
    errorTitle: `Couldn't load ${noun}`,
    fetchingNext: query.isFetchingNextPage,
    fetchNextError: query.isFetchNextPageError,
    onRetry: () => void query.refetch(),
    onLoadMore: query.fetchNextPage,
  };
}

function AllRexes({ userId, onRexPress }: Pick<Props, 'userId' | 'onRexPress'>) {
  const query = useMyRexes(userId);
  return (
    <ProfileAllItemsShell
      {...shellProps(query, query.data.length, 'rex')}
      skeleton={<ProfileSectionSkeleton section={PROFILE_SECTION.recs} />}
    >
      <ResponsiveGrid
        items={query.data}
        keyOf={(rec) => rec.id}
        renderItem={(rec, width) => (
          <ProfileRexCard rec={rec} width={width} onPress={() => onRexPress(rec)} />
        )}
      />
    </ProfileAllItemsShell>
  );
}

function AllCollections({ userId, onOpenCollection }: Pick<Props, 'userId' | 'onOpenCollection'>) {
  const query = useMyCollections(userId);
  return (
    <ProfileAllItemsShell
      {...shellProps(query, query.data.length, 'collections')}
      skeleton={<ProfileSectionSkeleton section={PROFILE_SECTION.collections} />}
    >
      <ResponsiveGrid
        items={query.data}
        keyOf={(collection) => collection.id}
        renderItem={(collection) => (
          <CollectionCard
            collection={collection}
            fill
            onPress={() => onOpenCollection(collection.id)}
          />
        )}
      />
    </ProfileAllItemsShell>
  );
}

function AllRexRequests({
  userId,
  isOwnProfile,
  onOpenRexRequest,
}: Pick<Props, 'userId' | 'isOwnProfile' | 'onOpenRexRequest'>) {
  const query = useMyRexRequests(userId, isOwnProfile);
  return (
    <ProfileAllItemsShell
      {...shellProps(query, query.data.length, 'rex requests')}
      skeleton={<ProfileSectionSkeleton section={PROFILE_SECTION.rexRequests} />}
    >
      <View className="gap-3">
        {query.data.map((request) => (
          <RexRequestCard
            key={request.id}
            request={request}
            onPress={() => onOpenRexRequest(request.id)}
          />
        ))}
      </View>
    </ProfileAllItemsShell>
  );
}

function ProfileAllItems({ section, ...props }: Props) {
  if (section === PROFILE_SECTION.recs) return <AllRexes {...props} />;
  if (section === PROFILE_SECTION.collections) return <AllCollections {...props} />;
  return <AllRexRequests {...props} />;
}

export default ProfileAllItems;
