import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import ProductBrandRexRow from '~/features/wish-list/ui/gems-section/ProductBrandRexRow';
import type { ProductBrandRexesState } from '~/features/wish-list/hooks/useProductBrandRexes';
import type { ProductBrandRexRow as ProductBrandRexRowData } from '~/features/wish-list/api/types';

const PAGE_STEP = 5;

type Props = {
  explore: ProductBrandRexesState;
  onAddToWishList: (row: ProductBrandRexRowData) => void;
  onOpenRex: (row: ProductBrandRexRowData) => void;
};

function ExploreProductsSection({ explore, onAddToWishList, onOpenRex }: Props) {
  const [limit, setLimit] = useState(PAGE_STEP);
  const isInitialLoading = explore.isFetching && explore.rows.length === 0;
  const showEmpty = !isInitialLoading && !explore.isError && explore.rows.length === 0;

  const showMore = () => {
    const next = limit + PAGE_STEP;
    setLimit(next);
    if (next >= explore.rows.length) explore.fetchNextPage();
  };

  return (
    <View>
      <Text className="mb-1 font-display text-lg text-foreground">Inspired by others</Text>
      <Text className="mb-4 text-sm text-muted-foreground">What other members love</Text>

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

      {explore.rows.length > 0 ? (
        <View className="overflow-hidden rounded-xl border border-border bg-card">
          {explore.rows.slice(0, limit).map((row, index) => (
            <ProductBrandRexRow
              key={row.id}
              item={row}
              divider={index > 0}
              onPress={() => onOpenRex(row)}
              onAddToWishList={() => onAddToWishList(row)}
            />
          ))}
          {explore.rows.length > limit || explore.hasNextPage ? (
            <Pressable
              onPress={showMore}
              disabled={explore.isFetchingNextPage}
              accessibilityRole="button"
              className="flex-row items-center justify-center gap-1 border-t border-border py-3 active:opacity-70"
            >
              <Text className="text-sm font-semibold text-accent-foreground">Show more</Text>
              <ChevronDown size={16} color={Theme.colors.accentForeground} />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {explore.isFetchNextPageError ? (
        <QueryListFooter isError onRetry={explore.fetchNextPage} />
      ) : null}
    </View>
  );
}

export default ExploreProductsSection;
