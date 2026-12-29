import React from 'react';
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

function shellProps(query: QueryState, noun: string) {
  return {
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

const byId = (item: { id: string }) => item.id;

function AllRexes({ userId, onRexPress }: Pick<Props, 'userId' | 'onRexPress'>) {
  const query = useMyRexes(userId);
  return (
    <ProfileAllItemsShell
      {...shellProps(query, 'rex')}
      items={query.data}
      keyOf={byId}
      layout="grid"
      renderItem={(rec, width) => (
        <ProfileRexCard rec={rec} width={width} onPress={() => onRexPress(rec)} />
      )}
      skeleton={<ProfileSectionSkeleton section={PROFILE_SECTION.recs} />}
    />
  );
}

function AllCollections({ userId, onOpenCollection }: Pick<Props, 'userId' | 'onOpenCollection'>) {
  const query = useMyCollections(userId);
  return (
    <ProfileAllItemsShell
      {...shellProps(query, 'collections')}
      items={query.data}
      keyOf={byId}
      layout="grid"
      renderItem={(collection) => (
        <CollectionCard
          collection={collection}
          fill
          onPress={() => onOpenCollection(collection.id)}
        />
      )}
      skeleton={<ProfileSectionSkeleton section={PROFILE_SECTION.collections} />}
    />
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
      {...shellProps(query, 'rex requests')}
      items={query.data}
      keyOf={byId}
      layout="list"
      renderItem={(request) => (
        <RexRequestCard request={request} onPress={() => onOpenRexRequest(request.id)} />
      )}
      skeleton={<ProfileSectionSkeleton section={PROFILE_SECTION.rexRequests} />}
    />
  );
}

function ProfileAllItems({ section, ...props }: Props) {
  if (section === PROFILE_SECTION.recs) return <AllRexes {...props} />;
  if (section === PROFILE_SECTION.collections) return <AllCollections {...props} />;
  return <AllRexRequests {...props} />;
}

export default ProfileAllItems;
