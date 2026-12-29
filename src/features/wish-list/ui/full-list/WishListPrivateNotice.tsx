import React from 'react';
import { Text, View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

function WishListPrivateNotice() {
  return (
    <View className="items-center gap-2 px-6 py-10">
      <Lock size={28} color={Theme.colors.muted} />
      <Text className="text-sm font-semibold text-foreground">This Wishlist is private</Text>
      <Text className="text-center text-sm text-muted-foreground">
        Only their Trusted and Inner Circle connections can see it.
      </Text>
    </View>
  );
}

export default WishListPrivateNotice;
