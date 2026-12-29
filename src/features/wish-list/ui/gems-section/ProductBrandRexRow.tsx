import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import RowActionPill from '~/shared/ui/primitives/RowActionPill';
import { VerifiedBadge } from '~/shared/ui/primitives/VerifiedBadge';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useCategoryIcon } from '~/shared/hooks/useActiveCategories';
import { cn } from '~/shared/lib/ui/styles';
import { PRODUCT_BRAND_CATEGORY_CODE } from '~/features/wish-list/config/rexBridge';
import type { ProductBrandRexRow as ProductBrandRexRowData } from '~/features/wish-list/api/types';

type Props = {
  item: ProductBrandRexRowData;
  divider: boolean;
  onPress: () => void;
  onAddToWishList: () => void;
};

function authorLabel(item: ProductBrandRexRowData): string {
  return `by ${item.author_display_name.trim() || 'a member'}`;
}

function ProductBrandRexRow({ item, divider, onPress, onAddToWishList }: Props) {
  const photoPath = item.photo_paths[0] ?? null;
  const categoryIcon = useCategoryIcon(PRODUCT_BRAND_CATEGORY_CODE);
  const placeholder = (
    <RexPhotoPlaceholder
      categoryIcon={categoryIcon}
      className="h-full w-full"
      emojiSize={20}
      accessibilityLabel={item.brand_name}
    />
  );

  return (
    <View
      className={cn(
        'min-w-0 flex-row items-center gap-3 px-4 py-3',
        divider && 'border-t border-border',
      )}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={item.brand_name}
        className="min-w-0 flex-1 flex-row items-center gap-3 active:opacity-90"
      >
        <View className="h-12 w-12 shrink-0 overflow-hidden rounded-lg">
          {photoPath ? (
            <SignedStorageImage
              bucket={REX_IMAGES_BUCKET}
              storagePath={photoPath}
              className="h-full w-full"
              contentFit="cover"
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
          <View className="mt-0.5 min-w-0 flex-row items-center gap-1">
            <Text className="shrink text-xs text-muted-foreground" numberOfLines={1}>
              {authorLabel(item)}
            </Text>
            {item.author_verified ? <VerifiedBadge size={12} /> : null}
          </View>
        </View>
      </Pressable>

      <RowActionPill
        icon={Plus}
        label="Add"
        accessibilityLabel={`Add ${item.brand_name} to your wishlist`}
        onPress={onAddToWishList}
      />
    </View>
  );
}

export default ProductBrandRexRow;
