import React from 'react';
import { Text, View } from 'react-native';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';
import { LoadMoreButton } from '~/shared/ui/primitives/LoadMoreButton';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import ProductBrandRexRow from '~/features/wish-list/ui/gems-section/ProductBrandRexRow';
import type { ProductBrandRexesState } from '~/features/wish-list/hooks/useProductBrandRexes';
import type { ProductBrandRexRow as ProductBrandRexRowData } from '~/features/wish-list/api/types';

type Props = {
  explore: ProductBrandRexesState;
  onAddToWishList: (row: ProductBrandRexRowData) => void;
  onOpenRex: (row: ProductBrandRexRowData) => void;
};

function ExploreProductsSection({ explore, onAddToWishList, onOpenRex }: Props) {
  const isInitialLoading = explore.isFetching && explore.rows.length === 0;
  const showEmpty = !isInitialLoading && !explore.isError && explore.rows.length === 0;

  return (
    <View>
      <Text className="mb-1 font-display text-lg text-foreground">Inspired by others</Text>
      <Text className="text-xs text-muted-foreground mb-4">
        See what other members are loving and add it to your own Wishlist
      </Text>

      <View className="mb-4">
        <TabSearchRow
          value={explore.query}
          onChangeText={explore.setQuery}
          placeholder="Search products and brands..."
        />
      </View>

      {explore.isError && explore.rows.length === 0 ? (
        <QueryErrorState compact title="Couldn't load" onRetry={explore.retry} />
      ) : null}

      {showEmpty ? (
        <View className="items-center py-8 gap-2">
          <Text className="text-sm text-muted-foreground">
            {explore.query.trim() ? 'No matches' : 'Nothing to explore yet'}
          </Text>
        </View>
      ) : null}

      {explore.rows.map((row) => (
        <ProductBrandRexRow
          key={row.id}
          item={row}
          onPress={() => onOpenRex(row)}
          onAddToWishList={() => onAddToWishList(row)}
        />
      ))}

      {explore.isFetchNextPageError ? (
        <QueryListFooter isError onRetry={explore.fetchNextPage} />
      ) : (
        <LoadMoreButton
          visible={explore.hasNextPage}
          loading={explore.isFetchingNextPage}
          onPress={explore.fetchNextPage}
        />
      )}
    </View>
  );
}

export default ExploreProductsSection;
