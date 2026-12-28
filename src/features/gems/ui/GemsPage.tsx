import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ListShowMoreRow from '~/shared/ui/primitives/ListShowMoreRow';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import { useGemsData } from '~/features/gems/hooks/useGemsData';
import { useGemsPageState } from '~/features/gems/hooks/useGemsPageState';
import { useRemoveUncollected } from '~/features/gems/hooks/useRemoveUncollected';
import { GEMS_TAB, type GemsTab } from '~/features/gems/config/tabs';
import CollectionsGrid from '~/features/gems/ui/CollectionsGrid';
import GemsHeader from '~/features/gems/ui/GemsHeader';
import SeeAllButton from '~/shared/ui/primitives/SeeAllButton';
import GemsOverlays from '~/features/gems/ui/GemsOverlays';
import UncollectedEmpty from '~/features/gems/ui/UncollectedEmpty';
import UncollectedRexRow from '~/features/gems/ui/uncollected-rex-row/UncollectedRexRow';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import type { ProductBrandRexRow, WishListItemRow } from '~/features/wish-list/api/types';
import { useMyWishList } from '~/features/wish-list/hooks/useMyWishList';
import { useProductBrandRexes } from '~/features/wish-list/hooks/useProductBrandRexes';
import { useWishListPageState } from '~/features/wish-list/hooks/gems/useWishListPageState';
import WishListSection from '~/features/wish-list/ui/gems-section/WishListSection';
import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';
import { limitWishListMedia } from '~/features/wish-list/lib/wishListMedia';
import { FAB_SCROLL_CLEARANCE, SHOW_MORE_STEP } from '~/shared/config/layout';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';

const ROW_KIND = {
  HEADER: 'header',
  COLLECTIONS: 'collections',
  WISHLIST: 'wishlist',
  EMPTY: 'empty',
  ROW: 'row',
  SHOW_MORE: 'showMore',
} as const;

type GemsListRow =
  | { kind: typeof ROW_KIND.HEADER }
  | { kind: typeof ROW_KIND.COLLECTIONS }
  | { kind: typeof ROW_KIND.WISHLIST }
  | { kind: typeof ROW_KIND.EMPTY }
  | { kind: typeof ROW_KIND.ROW; item: Recommendation }
  | { kind: typeof ROW_KIND.SHOW_MORE };

type GemsPageProps = {
  onRecommendationPress?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
  onOpenCollection?: (collectionId: string) => void;
  onOpenWishListWizard?: (prefill: WishListWizardPrefill | null) => void;
  onOpenWishListItem?: (item: WishListItemRow, isOwner: boolean) => void;
  onNavigateToCreateRex?: (source: AddYourOwnRecSource) => void;
  onOpenRexId?: (rexId: string) => void;
  onOpenFullWishList?: () => void;
};

function GemsPage({
  onRecommendationPress,
  onOpenCollection,
  onOpenWishListWizard,
  onOpenWishListItem,
  onNavigateToCreateRex,
  onOpenRexId,
  onOpenFullWishList,
}: GemsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<GemsTab>(GEMS_TAB.collections);
  const searching = searchQuery.trim().length > 0;
  const [collectionsLimit, setCollectionsLimit] = useState(SHOW_MORE_STEP);
  const { collections, uncollected } = useGemsData(searchQuery);
  const page = useGemsPageState({ onOpenCollection });
  const removeUncollected = useRemoveUncollected();

  const myWishList = useMyWishList();
  const productBrandRexes = useProductBrandRexes();
  const wishListPage = useWishListPageState({
    onNavigateToCreateRex: onNavigateToCreateRex ?? (() => {}),
    onOpenWishListWizard: onOpenWishListWizard ?? (() => {}),
  });

  const ownWishItems = myWishList.items;

  const refreshActiveTab = useCallback(() => {
    if (activeTab === GEMS_TAB.collections) return collections.refresh();
    if (activeTab === GEMS_TAB.wishlist) {
      return Promise.all([myWishList.refresh(), productBrandRexes.refresh()]);
    }
    return uncollected.refresh();
  }, [activeTab, collections, myWishList, productBrandRexes, uncollected]);
  const pull = usePullToRefresh(refreshActiveTab);

  const wishList = useMemo(
    () => ({
      ownList: myWishList,
      ownItems: ownWishItems,
      explore: productBrandRexes,
      onOpenItem: (item: WishListItemRow) => onOpenWishListItem?.(item, true),
      onTriedThis: (item: WishListItemRow) => {
        wishListPage.openTriedThis(item);
        wishListPage.triedThis.open();
      },
      onSeeAll: () => onOpenFullWishList?.(),
      onAddFromExplore: (row: ProductBrandRexRow) =>
        wishListPage.openWizard({
          kind: 'fromRex',
          sourceRexId: row.id,
          brandName: row.brand_name,
          productName: row.product_name,
          media: limitWishListMedia({ photoPaths: row.photo_paths, videos: [] }),
        }),
      onOpenExploreRex: (row: ProductBrandRexRow) => onOpenRexId?.(row.id),
    }),
    [
      myWishList,
      ownWishItems,
      productBrandRexes,
      onOpenWishListItem,
      wishListPage,
      onOpenRexId,
      onOpenFullWishList,
    ],
  );

  const counts = useMemo<Record<GemsTab, number | null>>(
    () => ({
      collections: collections.loading ? null : collections.items.length,
      wishlist: myWishList.loading ? null : ownWishItems.length,
      saved: uncollected.loading ? null : uncollected.items.length,
    }),
    [
      collections.loading,
      collections.items.length,
      myWishList.loading,
      ownWishItems.length,
      uncollected.loading,
      uncollected.items.length,
    ],
  );

  const onCreate = useCallback(
    (tab: GemsTab) => {
      if (tab === GEMS_TAB.collections) page.openCreateCollection();
      if (tab === GEMS_TAB.wishlist) wishListPage.openWizard(null);
    },
    [page, wishListPage],
  );

  const rows = useMemo<GemsListRow[]>(() => {
    if (activeTab === GEMS_TAB.collections) {
      return [{ kind: ROW_KIND.HEADER }, { kind: ROW_KIND.COLLECTIONS }];
    }
    if (activeTab === GEMS_TAB.wishlist) {
      return [{ kind: ROW_KIND.HEADER }, { kind: ROW_KIND.WISHLIST }];
    }
    if (uncollected.items.length === 0) {
      return [{ kind: ROW_KIND.HEADER }, { kind: ROW_KIND.EMPTY }];
    }
    return [
      { kind: ROW_KIND.HEADER },
      ...uncollected.items.map((item): GemsListRow => ({ kind: ROW_KIND.ROW, item })),
      ...(uncollected.hasNextPage ? [{ kind: ROW_KIND.SHOW_MORE } as const] : []),
    ];
  }, [activeTab, uncollected.items, uncollected.hasNextPage]);

  const keyExtractor = useCallback(
    (row: GemsListRow) => (row.kind === ROW_KIND.ROW ? row.item.id : row.kind),
    [],
  );

  const getItemType = useCallback((row: GemsListRow) => row.kind, []);

  const showMoreCollections = useCallback(() => {
    const next = collectionsLimit + SHOW_MORE_STEP;
    setCollectionsLimit(next);
    if (next >= collections.items.length && collections.hasNextPage) collections.fetchNextPage();
  }, [collectionsLimit, collections]);

  const renderItem = useCallback(
    ({ item: row, index }: { item: GemsListRow; index: number }) => {
      if (row.kind === ROW_KIND.HEADER) {
        return (
          <GemsHeader
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            counts={counts}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            onCreate={onCreate}
          />
        );
      }

      if (row.kind === ROW_KIND.COLLECTIONS) {
        return (
          <View className="px-4">
            <CollectionsGrid
              collections={collections}
              onOpenCollection={page.openCollection}
              onCreateCollection={page.openCreateCollection}
              limit={searching ? undefined : collectionsLimit}
            />
            {!searching &&
            (collections.items.length > collectionsLimit || collections.hasNextPage) ? (
              <SeeAllButton label="Show more" chevron="down" onPress={showMoreCollections} />
            ) : null}
          </View>
        );
      }

      if (row.kind === ROW_KIND.WISHLIST) return <WishListSection {...wishList} />;

      if (row.kind === ROW_KIND.SHOW_MORE) {
        return (
          <View className="px-4">
            <View className="overflow-hidden rounded-b-xl border-x border-b border-border bg-card">
              <ListShowMoreRow
                onPress={uncollected.fetchNextPage}
                disabled={uncollected.isFetchingNextPage}
              />
            </View>
          </View>
        );
      }

      if (row.kind === ROW_KIND.EMPTY) {
        return (
          <UncollectedEmpty
            loading={uncollected.loading}
            isError={uncollected.isError}
            onRetry={uncollected.retry}
          />
        );
      }

      return (
        <UncollectedRexRow
          item={row.item}
          position={{ first: index === 1, last: index === rows.length - 1 }}
          onPress={onRecommendationPress ? () => onRecommendationPress(row.item) : undefined}
          onAdd={() => page.openAddToCollection(row.item)}
          onRemove={() => removeUncollected.setTarget(row.item)}
        />
      );
    },
    [
      searching,
      collectionsLimit,
      showMoreCollections,
      rows.length,
      activeTab,
      counts,
      onCreate,
      searchQuery,
      collections,
      page,
      wishList,
      uncollected,
      onRecommendationPress,
      removeUncollected,
    ],
  );

  return (
    <>
      <FlashList
        data={rows}
        keyExtractor={keyExtractor}
        getItemType={getItemType}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshing={pull.refreshing}
        onRefresh={pull.onRefresh}
        contentContainerStyle={[webContainerStyle, { paddingBottom: FAB_SCROLL_CLEARANCE }]}
        ListFooterComponent={
          <View className="px-4">
            {activeTab === GEMS_TAB.saved && uncollected.isFetchNextPageError ? (
              <QueryListFooter isError onRetry={uncollected.fetchNextPage} />
            ) : null}
          </View>
        }
        drawDistance={400}
      />

      <GemsOverlays page={page} removeUncollected={removeUncollected} wishListPage={wishListPage} />
    </>
  );
}

export default GemsPage;
