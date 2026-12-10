import React, { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import CollectionCard from '~/features/collections/ui/CollectionCard';
import {
  PROFILE_SECTION,
  PROFILE_SECTION_TITLES,
  type ProfileSection,
} from '~/features/profile/config/sections';
import type { useProfileScreen } from '~/features/profile/hooks/useProfileScreen';
import ProfileRexCard from '~/features/profile/ui/ProfileRexCard';
import ProfileTabs from '~/features/profile/ui/ProfileTabs';
import ProfileItemsGrid from '~/features/profile/ui/all/ProfileItemsGrid';
import RexRequestCard from '~/features/rex-requests/ui/feed/RexRequestCard';
import { Theme } from '~/shared/theme/Theme';
import ProfileSeeAllButton from './ProfileSeeAllButton';

const GRID_PREVIEW = 4;
const REQUEST_PREVIEW = 2;

const EMPTY_LABELS: Record<ProfileSection, string> = {
  recs: 'No rex yet',
  collections: 'No collections yet',
  rexRequests: 'No rex requests yet',
};

type Flow = ReturnType<typeof useProfileScreen>;

function PreviewBody({ flow, section }: { flow: Flow; section: ProfileSection }) {
  const { content } = flow;
  if (section === PROFILE_SECTION.recs) {
    return (
      <ProfileItemsGrid
        items={content.myRexes.slice(0, GRID_PREVIEW)}
        keyOf={(rec) => rec.id}
        renderItem={(rec, width) => (
          <ProfileRexCard rec={rec} width={width} onPress={() => flow.onRexPress?.(rec)} />
        )}
      />
    );
  }
  if (section === PROFILE_SECTION.collections) {
    return (
      <ProfileItemsGrid
        items={content.myCollections.slice(0, GRID_PREVIEW)}
        keyOf={(collection) => collection.id}
        renderItem={(collection) => (
          <CollectionCard
            collection={collection}
            fill
            onPress={() => flow.openCollection(collection.id)}
          />
        )}
      />
    );
  }
  return (
    <View className="mb-3 gap-3">
      {content.myRexRequests.slice(0, REQUEST_PREVIEW).map((request) => (
        <RexRequestCard
          key={request.id}
          request={request}
          onPress={() => flow.openRexRequest(request.id)}
        />
      ))}
    </View>
  );
}

function ProfileContentSections({ flow }: { flow: Flow }) {
  const [active, setActive] = useState<ProfileSection>(PROFILE_SECTION.recs);
  const { content } = flow;
  const counts: Record<ProfileSection, number> = {
    recs: content.rexCount,
    collections: content.collectionsCount,
    rexRequests: content.rexRequestsCount,
  };
  const loading = {
    recs: content.rexesLoading,
    collections: content.collectionsLoading,
    rexRequests: content.rexRequestsLoading,
  }[active];
  const preview = active === PROFILE_SECTION.rexRequests ? REQUEST_PREVIEW : GRID_PREVIEW;
  const count = counts[active];

  return (
    <>
      <ProfileTabs active={active} onChange={setActive} counts={counts} />
      <View className="px-4 pt-4">
        {count > 0 ? (
          <>
            <PreviewBody flow={flow} section={active} />
            {count > preview ? (
              <ProfileSeeAllButton
                label={`See all ${count} ${PROFILE_SECTION_TITLES[active].toLowerCase()}`}
                onPress={() => flow.openAllItems(active)}
              />
            ) : null}
          </>
        ) : loading ? (
          <View className="items-center py-8">
            <ActivityIndicator color={Theme.colors.muted} />
          </View>
        ) : (
          <Text className="py-8 text-center text-sm text-muted-foreground">
            {EMPTY_LABELS[active]}
          </Text>
        )}
      </View>
    </>
  );
}

export default ProfileContentSections;
