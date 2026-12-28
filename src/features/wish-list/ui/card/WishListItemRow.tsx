import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import RowActionPill from '~/shared/ui/primitives/RowActionPill';
import { cn } from '~/shared/lib/ui/styles';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useCategoryIcon } from '~/shared/hooks/useActiveCategories';
import { PRODUCT_BRAND_CATEGORY_CODE } from '~/features/wish-list/config/rexBridge';
import type { WishListItemRow as WishListItemRowData } from '~/features/wish-list/api/types';
import { wishListCoverPath, wishListItemMedia } from '~/features/wish-list/lib/wishListMedia';

type Props = {
  item: WishListItemRowData;
  onPress: () => void;
  onTriedThis?: () => void;
  grouped?: boolean;
  divider?: boolean;
};

function WishListItemRow({ item, onPress, onTriedThis, grouped = false, divider = false }: Props) {
  const categoryIcon = useCategoryIcon(PRODUCT_BRAND_CATEGORY_CODE);
  const coverPath = wishListCoverPath(wishListItemMedia(item));
  const placeholder = (
    <RexPhotoPlaceholder
      categoryIcon={categoryIcon}
      className="h-full w-full"
      accessibilityLabel={item.brand_name}
    />
  );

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
        {coverPath ? (
          <SignedStorageImage
            bucket={REX_IMAGES_BUCKET}
            storagePath={coverPath}
            className="h-full w-full"
            contentFit="cover"
            skeletonUntilLoaded
            accessibilityLabel={item.brand_name}
            fallback={placeholder}
          />
        ) : (
          placeholder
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
        <RowActionPill
          icon={Check}
          label="Tried it"
          accessibilityLabel="I've tried it now"
          onPress={onTriedThis}
        />
      ) : null}
    </Pressable>
  );
}

export default WishListItemRow;
