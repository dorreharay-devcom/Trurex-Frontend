import React from 'react';
import { ProfileStat, ProfileStatDivider } from '~/features/profile/ui/header/ProfileStats';

type Props = {
  count: number | null;
  onOpenWishList: () => void;
};

function ProfileWishListSection({ count, onOpenWishList }: Props) {
  if (!count) return null;

  return (
    <>
      <ProfileStatDivider />
      <ProfileStat
        value={`🎁 ${count}`}
        label="Wishlist"
        accessibilityLabel={`${count} wishlist items`}
        onPress={onOpenWishList}
      />
    </>
  );
}

export default ProfileWishListSection;
