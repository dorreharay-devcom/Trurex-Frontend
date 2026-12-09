import React from 'react';
import ProfileQuickLink from '~/features/profile/ui/ProfileQuickLink';

type Props = {
  onPress: () => void;
};

function ProfileReferralsSection({ onPress }: Props) {
  return <ProfileQuickLink emoji="🤝" label="Invite friends" onPress={onPress} />;
}

export default ProfileReferralsSection;
