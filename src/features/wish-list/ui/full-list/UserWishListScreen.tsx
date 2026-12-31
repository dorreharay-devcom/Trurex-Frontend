import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Share2 } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { LoadMoreButton } from '~/shared/ui/primitives/LoadMoreButton';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import RowSkeletonList from '~/shared/ui/primitives/RowSkeletonList';
import { useUserWishList } from '~/features/wish-list/hooks/useUserWishList';
import { useWishListPageState } from '~/features/wish-list/hooks/gems/useWishListPageState';
import WishListItemRow from '~/features/wish-list/ui/card/WishListItemRow';
import WishListEmpty from '~/features/wish-list/ui/gems-section/WishListEmpty';
import WishListPrivateNotice from '~/features/wish-list/ui/full-list/WishListPrivateNotice';
import TriedThisConfirmDialog from '~/features/wish-list/ui/detail/TriedThisConfirmDialog';
import { shareWishList } from '~/features/wish-list/lib/share';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import type { WishListItemRow as WishListItemRowData } from '~/features/wish-list/api/types';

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
  const page = useWishListPageState({ onNavigateToCreateRex, onOpenWishListWizard: () => {} });

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={webContainerStyle}
      contentContainerClassName="p-4 pb-40"
    >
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

      {list.loading ? (
        <RowSkeletonList />
      ) : list.isPrivate ? (
        <WishListPrivateNotice />
      ) : list.items.length === 0 ? (
        <WishListEmpty isError={list.isError} onRetry={list.retry} />
      ) : (
        <>
          <View className="gap-3">
            {list.items.map((item) => (
              <WishListItemRow
                key={item.id}
                item={item}
                onPress={() => onOpenWishListItem(item, isOwnProfile)}
                onTriedThis={
                  isOwnProfile
                    ? () => {
                        page.openTriedThis(item);
                        page.triedThis.open();
                      }
                    : undefined
                }
              />
            ))}
          </View>
          {list.isFetchNextPageError ? (
            <QueryListFooter isError onRetry={list.fetchNextPage} />
          ) : (
            <LoadMoreButton
              visible={list.hasNextPage}
              loading={list.isFetchingNextPage}
              onPress={list.fetchNextPage}
            />
          )}
        </>
      )}

      {isOwnProfile ? (
        <TriedThisConfirmDialog
          visible={page.triedThis.confirmOpen}
          onYes={page.triedThis.confirmYes}
          onNo={page.triedThis.confirmNo}
          onClose={page.triedThis.close}
          pending={page.triedThis.pending}
        />
      ) : null}
    </ScrollView>
  );
}

export default UserWishListScreen;
