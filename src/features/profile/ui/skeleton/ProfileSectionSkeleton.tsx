import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { PROFILE_SECTION, type ProfileSection } from '~/features/profile/config/sections';
import RexRequestCardSkeleton from '~/features/rex-requests/ui/feed/RexRequestCardSkeleton';
import { ProfileCollectionsSkeleton } from './ProfileCollectionsSkeleton';
import { ProfileRexGridSkeleton } from './ProfileRexGridSkeleton';

const REQUEST_SKELETON_COUNT = 3;

type Props = {
  section: ProfileSection;
};

const ProfileSectionSkeleton = ({ section }: Props) => {
  const { width: windowWidth } = useWindowDimensions();

  if (section === PROFILE_SECTION.recs) {
    return <ProfileRexGridSkeleton windowWidth={windowWidth} />;
  }
  if (section === PROFILE_SECTION.collections) {
    return <ProfileCollectionsSkeleton windowWidth={windowWidth} />;
  }
  return (
    <View className="gap-3">
      {Array.from({ length: REQUEST_SKELETON_COUNT }, (_, index) => (
        <RexRequestCardSkeleton key={index} />
      ))}
    </View>
  );
};

export default ProfileSectionSkeleton;
