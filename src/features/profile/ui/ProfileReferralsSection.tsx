import React from 'react';
import ProfileLinkRow from '~/features/profile/ui/ProfileLinkRow';

type Props = {
  onPress: () => void;
};

function ProfileReferralsSection({ onPress }: Props) {
  return (
    <ProfileLinkRow
      emoji="🤝"
      title="Invite Friends"
      subtitle="Share a little joy"
      onPress={onPress}
    />
  );
}

export default ProfileReferralsSection;
