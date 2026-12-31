import React from 'react';
import { ProfileStat, ProfileStatDivider } from '~/features/profile/ui/header/ProfileStats';
import { formatCompactCount } from '~/shared/lib/data/compactCount';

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
        value={`🎁 ${formatCompactCount(count)}`}
        label="Wishlist"
        accessibilityLabel={`${count} wishlist items`}
        onPress={onOpenWishList}
      />
    </>
  );
}

export default ProfileWishListSection;
