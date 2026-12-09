import React from 'react';
import ProfileHighlightTile from '~/features/profile/ui/ProfileHighlightTile';

type Props = {
  onPress: () => void;
};

function ProfileReferralsSection({ onPress }: Props) {
  return <ProfileHighlightTile emoji="🤝" label="Invite" onPress={onPress} />;
}

export default ProfileReferralsSection;
