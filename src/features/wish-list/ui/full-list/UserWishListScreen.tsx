import React from 'react';
import { Text, TouchableOpacity, View, type ViewStyle } from 'react-native';
import type { ListRenderItem } from '@shopify/flash-list';
import { Theme } from '~/shared/theme/Theme';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { FeedList } from '~/shared/ui/layout/FeedList';
import { LoadMoreButton } from '~/shared/ui/primitives/LoadMoreButton';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import RowSkeletonList from '~/shared/ui/primitives/RowSkeletonList';
import { useUserWishList } from '~/features/wish-list/hooks/useUserWishList';
import { useTriedThisDialog } from '~/features/wish-list/hooks/detail/useTriedThisDialog';
import WishListItemRow from '~/features/wish-list/ui/card/WishListItemRow';
import WishListEmpty from '~/features/wish-list/ui/gems-section/WishListEmpty';
import WishListPrivateNotice from '~/features/wish-list/ui/full-list/WishListPrivateNotice';
import TriedThisConfirmDialog from '~/features/wish-list/ui/detail/TriedThisConfirmDialog';
import { shareWishList } from '~/features/wish-list/lib/share';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import type { WishListItemRow as WishListItemRowData } from '~/features/wish-list/api/types';
import { ArrowLeft, Share2 } from '~/shared/ui/icons';

const LIST_CONTENT_STYLE: ViewStyle = { ...webContainerStyle, padding: 16, paddingBottom: 160 };
const NO_ITEMS: WishListItemRowData[] = [];

function itemKey(item: WishListItemRowData): string {
  return item.id;
}

function RowGap() {
  return <View className="h-3" />;
}

type Props = {
  userId: string;
  isOwnProfile: boolean;
  onBack: () => void;
  onNavigateToCreateRex: (source: AddYourOwnRecSource) => void;
  onOpenWishListItem: (item: WishListItemRowData, isOwner: boolean) => void;
};

function UserWishListScreen({
  userId,
  isOwnProfile,
  onBack,
  onNavigateToCreateRex,
  onOpenWishListItem,
}: Props) {
  const list = useUserWishList({ userId, isOwnProfile });
  const triedThis = useTriedThisDialog(onNavigateToCreateRex);
  const visibleItems = list.loading || list.isPrivate ? NO_ITEMS : list.items;

  const renderItem: ListRenderItem<WishListItemRowData> = ({ item }) => (
    <WishListItemRow
      item={item}
      onPress={() => onOpenWishListItem(item, isOwnProfile)}
      onTriedThis={isOwnProfile ? () => triedThis.start(item) : undefined}
    />
  );

  const header = (
    <View className="mb-4 flex-row items-center gap-3">
      <TouchableOpacity
        onPress={onBack}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityRole="button"
        accessibilityLabel="Back"
      >
        <ArrowLeft size={20} color={Theme.colors.foreground} />
      </TouchableOpacity>
      <Text
        accessibilityRole="header"
        className="flex-1 text-lg font-bold text-foreground"
        numberOfLines={1}
      >
        Wishlist
      </Text>
      {list.items.length > 0 ? (
        <TouchableOpacity
          onPress={() => void shareWishList(userId, isOwnProfile)}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityRole="button"
          accessibilityLabel="Share wishlist"
        >
          <Share2 size={20} color={Theme.colors.foreground} />
        </TouchableOpacity>
      ) : null}
    </View>
  );

  const emptyState = list.loading ? (
    <RowSkeletonList />
  ) : list.isPrivate ? (
    <WishListPrivateNotice />
  ) : (
    <WishListEmpty isError={list.isError} onRetry={list.retry} />
  );

  const footer =
    visibleItems.length === 0 ? null : list.isFetchNextPageError ? (
      <QueryListFooter isError onRetry={list.fetchNextPage} />
    ) : (
      <LoadMoreButton
        visible={list.hasNextPage}
        loading={list.isFetchingNextPage}
        onPress={list.fetchNextPage}
      />
    );

  return (
    <View className="min-h-0 flex-1">
      <FeedList
        data={visibleItems}
        keyExtractor={itemKey}
        renderItem={renderItem}
        ItemSeparatorComponent={RowGap}
        ListHeaderComponent={header}
        ListEmptyComponent={emptyState}
        ListFooterComponent={footer}
        contentContainerStyle={LIST_CONTENT_STYLE}
      />

      {isOwnProfile ? (
        <TriedThisConfirmDialog
          visible={triedThis.confirmOpen}
          onYes={triedThis.confirmYes}
          onNo={triedThis.confirmNo}
          onClose={triedThis.close}
          pending={triedThis.pending}
        />
      ) : null}
    </View>
  );
}

export default UserWishListScreen;
