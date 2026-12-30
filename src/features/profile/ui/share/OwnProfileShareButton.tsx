import React, { useState } from 'react';
import { Share2 } from 'lucide-react-native';
import type { ProfileData } from '~/features/profile/types/profile';
import ProfileShareSheet from '~/features/profile/ui/share/ProfileShareSheet';
import type { RexScoreTier } from '~/features/rex-score/types/rexScoreTier';
import ActionButton from '~/shared/ui/primitives/ActionButton';

type Props = {
  profile: ProfileData;
  tier: RexScoreTier | null;
  avatarRefreshKey?: number;
};

function OwnProfileShareButton({ profile, tier, avatarRefreshKey }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ActionButton icon={Share2} label="Share profile" onPress={() => setOpen(true)} />
      <ProfileShareSheet
        open={open}
        profile={profile}
        tier={tier}
        avatarRefreshKey={avatarRefreshKey}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export default OwnProfileShareButton;
