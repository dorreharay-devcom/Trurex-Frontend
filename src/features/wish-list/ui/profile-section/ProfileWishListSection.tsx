import React from 'react';
import { View } from 'react-native';
import ProfileLinkRow from '~/features/profile/ui/ProfileLinkRow';
import { useProfileWishList } from '~/features/wish-list/hooks/useProfileWishList';
import type { ProfileData } from '~/features/profile/types/profile';
import { RELATIONSHIP_STATUS } from '~/shared/config/relationshipStatus';

type Props = {
  profile: ProfileData;
  isOwnProfile: boolean;
  onOpenWishList: () => void;
  grouped?: boolean;
};

function ProfileWishListSection({ profile, isOwnProfile, onOpenWishList, grouped = false }: Props) {
  const canView = isOwnProfile || profile.relationshipStatus === RELATIONSHIP_STATUS.trusted;
  const { items, isLoading } = useProfileWishList({
    userId: profile.userId,
    isOwnProfile,
    enabled: canView,
  });

  if (!canView) return null;
  if (!isLoading && items.length === 0) return null;

  const row = (
    <ProfileLinkRow
      emoji="🎁"
      title="Wishlist"
      subtitle="Things I got my eye on"
      onPress={onOpenWishList}
    />
  );

  if (grouped) {
    return (
      <>
        <View className="h-px bg-border" />
        {row}
      </>
    );
  }

  return (
    <View className="mx-4 mt-3 overflow-hidden rounded-xl border border-border bg-background">
      {row}
    </View>
  );
}

export default ProfileWishListSection;
