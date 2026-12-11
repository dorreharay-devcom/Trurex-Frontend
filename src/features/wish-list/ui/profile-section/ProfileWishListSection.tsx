import React from 'react';
import { Pressable, Text } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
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

  return (
    <Pressable
      onPress={onOpenWishList}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`${items.length} wishlist items`}
      className="flex-row items-baseline gap-1 active:opacity-70"
    >
      <Text className="text-base font-bold text-foreground">🎁 {items.length}</Text>
      <Text className="text-sm text-muted-foreground">Wishlist</Text>
      <ChevronRight size={14} color={Theme.colors.muted} style={{ alignSelf: 'center' }} />
    </Pressable>
  );
}

export default ProfileWishListSection;
