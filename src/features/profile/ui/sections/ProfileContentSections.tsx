import React from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import CollectionCard from '~/features/collections/ui/CollectionCard';
import {
  PROFILE_SECTION,
  PROFILE_SECTION_TITLES,
  type ProfileSection,
} from '~/features/profile/config/sections';
import type { useProfileScreen } from '~/features/profile/hooks/useProfileScreen';
import ProfileRexCard from '~/features/profile/ui/ProfileRexCard';
import RexRequestCard from '~/features/rex-requests/ui/feed/RexRequestCard';
import ProfileContentRow from './ProfileContentRow';

const PREVIEW_LIMIT = 8;
const TILE_WIDTH = 148;
const REQUEST_MAX_WIDTH = 300;
const REQUEST_SKELETON_HEIGHT = 140;

type Flow = ReturnType<typeof useProfileScreen>;

type Props = {
  flow: Flow;
};

function ProfileContentSections({ flow }: Props) {
  const { width: windowWidth } = useWindowDimensions();
  const { content, isOwnProfile } = flow;
  const requestWidth = Math.min(REQUEST_MAX_WIDTH, windowWidth - 64);
  const emptyLabel = (noun: string) => (isOwnProfile ? `No ${noun} yet` : undefined);
  const seeAll = (section: ProfileSection) => () => flow.openAllItems(section);

  const nothingShared =
    !isOwnProfile &&
    !content.rexesLoading &&
    !content.collectionsLoading &&
    !content.rexRequestsLoading &&
    content.myRexes.length + content.myCollections.length + content.myRexRequests.length === 0;

  if (nothingShared) {
    return (
      <Text className="py-8 text-center text-sm text-muted-foreground">Nothing shared yet</Text>
    );
  }

  return (
    <View className="gap-7 pt-4">
      <ProfileContentRow
        title={PROFILE_SECTION_TITLES.recs}
        count={content.rexCount}
        loading={content.rexesLoading}
        emptyLabel={emptyLabel('rex')}
        skeletonWidth={TILE_WIDTH}
        skeletonHeight={TILE_WIDTH}
        onSeeAll={seeAll(PROFILE_SECTION.recs)}
      >
        {content.myRexes.slice(0, PREVIEW_LIMIT).map((rec) => (
          <ProfileRexCard
            key={rec.id}
            rec={rec}
            width={TILE_WIDTH}
            onPress={() => flow.onRexPress?.(rec)}
          />
        ))}
      </ProfileContentRow>

      <ProfileContentRow
        title={PROFILE_SECTION_TITLES.collections}
        count={content.collectionsCount}
        loading={content.collectionsLoading}
        emptyLabel={emptyLabel('collections')}
        skeletonWidth={TILE_WIDTH}
        skeletonHeight={TILE_WIDTH}
        onSeeAll={seeAll(PROFILE_SECTION.collections)}
      >
        {content.myCollections.slice(0, PREVIEW_LIMIT).map((collection) => (
          <View key={collection.id} style={{ width: TILE_WIDTH }}>
            <CollectionCard
              collection={collection}
              fill
              onPress={() => flow.openCollection(collection.id)}
            />
          </View>
        ))}
      </ProfileContentRow>

      <ProfileContentRow
        title={PROFILE_SECTION_TITLES.rexRequests}
        count={content.rexRequestsCount}
        loading={content.rexRequestsLoading}
        emptyLabel={emptyLabel('requests')}
        skeletonWidth={requestWidth}
        skeletonHeight={REQUEST_SKELETON_HEIGHT}
        onSeeAll={seeAll(PROFILE_SECTION.rexRequests)}
      >
        {content.myRexRequests.slice(0, PREVIEW_LIMIT).map((request) => (
          <View key={request.id} style={{ width: requestWidth }}>
            <RexRequestCard request={request} onPress={() => flow.openRexRequest(request.id)} />
          </View>
        ))}
      </ProfileContentRow>
    </View>
  );
}

export default ProfileContentSections;
