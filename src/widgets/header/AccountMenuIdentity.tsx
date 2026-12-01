import React from 'react';
import { Text, View } from 'react-native';
import type { MyProfile } from '~/features/business-account/types/myProfile';
import { withHandlePrefix } from '~/shared/lib/recommendation/mapApiRow';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';

type Props = {
  profile: MyProfile;
};

function AccountMenuIdentity({ profile }: Props) {
  const handle = withHandlePrefix(profile.handle);

  return (
    <View className="mb-2 flex-row items-center gap-3 border-b border-border px-3 pb-3 pt-1">
      <SignedUserAvatar
        name={profile.displayName}
        avatar={profile.avatarUrl}
        className="h-12 w-12"
        sizePt={48}
      />
      <View className="min-w-0 flex-1">
        <Text className="font-display text-base font-semibold text-foreground" numberOfLines={1}>
          {profile.displayName}
        </Text>
        {handle ? (
          <Text className="text-sm text-muted-foreground" numberOfLines={1}>
            {handle}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

export default AccountMenuIdentity;
