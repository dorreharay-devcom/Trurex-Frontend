import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  count: number | null;
  onOpenWishList: () => void;
};

function ProfileWishListSection({ count, onOpenWishList }: Props) {
  if (!count) return null;

  return (
    <Pressable
      onPress={onOpenWishList}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`${count} wishlist items`}
      className="flex-1 items-center active:opacity-70"
    >
      <Text className="text-base font-bold text-foreground">{count}</Text>
      <View className="flex-row items-center gap-0.5">
        <Text className="text-sm text-muted-foreground">Wishlist</Text>
        <ChevronRight size={14} color={Theme.colors.muted} />
      </View>
    </Pressable>
  );
}

export default ProfileWishListSection;
