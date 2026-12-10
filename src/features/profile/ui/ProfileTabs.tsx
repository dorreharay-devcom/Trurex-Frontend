import React from 'react';
import { View } from 'react-native';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';
import {
  PROFILE_SECTION,
  PROFILE_SECTION_TITLES,
  type ProfileSection,
} from '~/features/profile/config/sections';

type Props = {
  active: ProfileSection;
  onChange: (section: ProfileSection) => void;
  counts: Record<ProfileSection, number>;
};

const ORDER = [PROFILE_SECTION.recs, PROFILE_SECTION.collections, PROFILE_SECTION.rexRequests];

const ProfileTabs = ({ active, onChange, counts }: Props) => (
  <View className="px-4 pt-5">
    <SegmentedControl
      options={ORDER.map((id) => ({ id, label: `${PROFILE_SECTION_TITLES[id]} · ${counts[id]}` }))}
      value={active}
      onChange={onChange}
    />
  </View>
);

export default ProfileTabs;
