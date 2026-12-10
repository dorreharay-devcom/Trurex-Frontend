import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useCategoryIcon } from '~/shared/hooks/useActiveCategories';
import { PRODUCT_BRAND_CATEGORY_CODE } from '~/features/wish-list/config/rexBridge';
import WishListTagRow from '~/features/wish-list/ui/card/WishListTagRow';
import type { WishListItemRow } from '~/features/wish-list/api/types';

type Props = {
  item: WishListItemRow;
  width: number;
  onPress: () => void;
  onTriedThis?: () => void;
};

function WishListItemCard({ item, width, onPress, onTriedThis }: Props) {
  const categoryIcon = useCategoryIcon(PRODUCT_BRAND_CATEGORY_CODE);

  return (
    <Pressable
      onPress={onPress}
      style={{ width }}
      className="flex-1 overflow-hidden rounded-xl border border-border bg-card active:opacity-90"
    >
      <View className="aspect-[4/3] w-full">
        {item.photo_path ? (
          <SignedStorageImage
            bucket={REX_IMAGES_BUCKET}
            storagePath={item.photo_path}
            className="h-full w-full"
            contentFit="cover"
            skeletonUntilLoaded
            accessibilityLabel={item.brand_name}
          />
        ) : (
          <RexPhotoPlaceholder
            categoryIcon={categoryIcon}
            className="h-full w-full"
            accessibilityLabel={item.brand_name}
          />
        )}
      </View>

      <View className="flex-1 justify-between gap-2.5 p-3">
        <View className="gap-2">
          <View>
            <Text className="text-[15px] font-semibold text-foreground" numberOfLines={2}>
              {item.brand_name}
            </Text>
            {item.product_name ? (
              <Text className="mt-0.5 text-xs text-muted-foreground" numberOfLines={1}>
                {item.product_name}
              </Text>
            ) : null}
          </View>

          <WishListTagRow tags={item.tags} />
        </View>

        {onTriedThis ? (
          <Pressable
            onPress={onTriedThis}
            accessibilityRole="button"
            accessibilityLabel="I've tried it now"
            className="flex-row items-center justify-center gap-1 rounded-full bg-border/30 py-2 active:opacity-70"
          >
            <Check size={14} color={Theme.colors.foreground} />
            <Text className="text-xs font-semibold text-foreground">Tried it</Text>
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
}

export default WishListItemCard;
