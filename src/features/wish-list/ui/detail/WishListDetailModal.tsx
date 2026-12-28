import React from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { Link2 } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import DetailQuote from '~/features/rex-detail/ui/common/DetailQuote';
import DetailHeader from '~/features/rex-detail/ui/common/DetailHeader';
import DestructiveActionConfirmModal from '~/shared/ui/destructive-confirm/DestructiveActionConfirmModal';
import { CREATE_REC_STEP_INNER } from '~/features/rex-create/config/layout';
import type { WishListItemRow } from '~/features/wish-list/api/types';
import type { useDeleteWishListItem } from '~/features/wish-list/hooks/detail/useDeleteWishListItem';
import type { useTriedThis } from '~/features/wish-list/hooks/detail/useTriedThis';
import TriedThisConfirmDialog from '~/features/wish-list/ui/detail/TriedThisConfirmDialog';
import WishListDetailHero from '~/features/wish-list/ui/detail/WishListDetailHero';
import WishListDetailTags from '~/features/wish-list/ui/detail/WishListDetailTags';
import WishListDetailFacts from '~/features/wish-list/ui/detail/WishListDetailFacts';
import WishListTriedCard from '~/features/wish-list/ui/detail/WishListTriedCard';

const DELETE_WISH_LIST_ITEM_MESSAGE = "This removes it from your Wishlist. This can't be undone.";

type Props = {
  visible: boolean;
  embedded?: boolean;
  item: WishListItemRow | null;
  isOwner: boolean;
  onClose: () => void;
  onEdit?: () => void;
  onDelete: () => void;
  onTriedThis?: () => void;
  del: ReturnType<typeof useDeleteWishListItem>;
  triedThis: ReturnType<typeof useTriedThis>;
};

function WishListDetailModal({
  visible,
  embedded = false,
  item,
  isOwner,
  onClose,
  onEdit,
  onDelete,
  onTriedThis,
  del,
  triedThis,
}: Props) {
  const { height: windowHeight } = useWindowDimensions();
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible,
    windowHeight,
    onClose,
  });

  return (
    <OverlayModal
      embedded={embedded}
      visible={visible}
      onRequestClose={handleClose}
      contentTranslateY={sheetTranslateY}
    >
      <View className="flex-1 min-h-0 flex-col">
        <DetailHeader
          isOwner={isOwner}
          showReport={false}
          onBack={handleClose}
          onEdit={isOwner ? onEdit : undefined}
          onDelete={onDelete}
          onReport={() => {}}
        />
        {item ? (
          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            contentContainerClassName="items-center pb-8"
          >
            <View className={`${CREATE_REC_STEP_INNER} gap-6`}>
              <WishListDetailHero
                photoPaths={item.photo_paths}
                videos={item.videos}
                name={item.brand_name}
              />

              <View className="gap-1">
                <Text className="font-display text-2xl text-foreground">{item.brand_name}</Text>
                {item.product_name ? (
                  <Text className="text-base text-muted-foreground">{item.product_name}</Text>
                ) : null}
                {item.source_rex_id && item.source_rex_place_name ? (
                  <View className="mt-1 flex-row items-center gap-1.5">
                    <Link2 size={14} color={Theme.colors.secondaryText} />
                    <Text className="min-w-0 shrink text-sm text-muted-foreground">
                      From your review of {item.source_rex_place_name}
                    </Text>
                  </View>
                ) : null}
              </View>

              <WishListDetailFacts size={item.size} colour={item.colour} />
              <DetailQuote text={item.note} />
              <WishListDetailTags tags={item.tags} />

              {isOwner && onTriedThis ? <WishListTriedCard onPress={onTriedThis} /> : null}
            </View>
          </ScrollView>
        ) : null}
      </View>
      <DestructiveActionConfirmModal
        inline
        visible={del.confirmOpen}
        title="Delete this item?"
        message={DELETE_WISH_LIST_ITEM_MESSAGE}
        confirmLabel="Delete"
        pending={del.pending}
        onCancel={del.closeConfirm}
        onConfirm={del.confirmDelete}
      />
      <TriedThisConfirmDialog
        embedded
        visible={triedThis.confirmOpen}
        onYes={triedThis.confirmYes}
        onNo={triedThis.confirmNo}
        onClose={triedThis.close}
        pending={triedThis.pending}
      />
    </OverlayModal>
  );
}

export default WishListDetailModal;
