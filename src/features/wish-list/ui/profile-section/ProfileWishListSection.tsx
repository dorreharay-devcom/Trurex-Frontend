import React from 'react';
import ProfileQuickLink from '~/features/profile/ui/ProfileQuickLink';
import { useProfileWishList } from '~/features/wish-list/hooks/useProfileWishList';
import type { ProfileData } from '~/features/profile/types/profile';
import { RELATIONSHIP_STATUS } from '~/shared/config/relationshipStatus';

type Props = {
  profile: ProfileData;
  isOwnProfile: boolean;
  onOpenWishList: () => void;
};

function ProfileWishListSection({ profile, isOwnProfile, onOpenWishList }: Props) {
  const canView = isOwnProfile || profile.relationshipStatus === RELATIONSHIP_STATUS.trusted;
  const { items, isLoading } = useProfileWishList({
    userId: profile.userId,
    isOwnProfile,
    enabled: canView,
  });

  if (!canView) return null;
  if (!isLoading && items.length === 0) return null;

  return <ProfileQuickLink emoji="🎁" label="Wishlist" onPress={onOpenWishList} />;
}

export default ProfileWishListSection;
