import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useCategoryIcon } from '~/shared/hooks/useActiveCategories';
import { PRODUCT_BRAND_CATEGORY_CODE } from '~/features/wish-list/config/rexBridge';
import type { WishListItemRow as WishListItemRowData } from '~/features/wish-list/api/types';

type Props = {
  item: WishListItemRowData;
  onPress: () => void;
  onTriedThis?: () => void;
  grouped?: boolean;
  divider?: boolean;
};

function WishListItemRow({ item, onPress, onTriedThis, grouped = false, divider = false }: Props) {
  const categoryIcon = useCategoryIcon(PRODUCT_BRAND_CATEGORY_CODE);

  return (
    <Pressable
      onPress={onPress}
      className={cn(
        'flex-row items-center gap-3 active:opacity-90',
        grouped ? 'px-4 py-3' : 'rounded-2xl border border-border bg-card p-3',
        divider && 'border-t border-border',
      )}
    >
      <View className="h-12 w-12 shrink-0 overflow-hidden rounded-lg">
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

      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-semibold text-foreground" numberOfLines={1}>
          {item.brand_name}
        </Text>
        {item.product_name ? (
          <Text className="mt-0.5 text-xs text-muted-foreground" numberOfLines={1}>
            {item.product_name}
          </Text>
        ) : null}
      </View>

      {onTriedThis ? (
        <Pressable
          onPress={onTriedThis}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="I've tried it now"
          className="shrink-0 flex-row items-center gap-1 rounded-full bg-border/30 px-3 py-1.5 active:opacity-70"
        >
          <Check size={13} color={Theme.colors.foreground} />
          <Text className="text-xs font-semibold text-foreground">Tried it</Text>
        </Pressable>
      ) : null}
    </Pressable>
  );
}

export default WishListItemRow;
