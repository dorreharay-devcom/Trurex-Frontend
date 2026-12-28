import React from 'react';
import CollectionCard from '~/features/collections/ui/CollectionCard';
import EmptyCollectionsCard from '~/features/gems/ui/EmptyCollectionsCard';
import type { GemsCollectionsState } from '~/features/gems/hooks/useGemsData';
import ResponsiveGrid from '~/shared/ui/layout/ResponsiveGrid';
import { LoadMoreButton } from '~/shared/ui/primitives/LoadMoreButton';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const SKELETON_KEYS = ['a', 'b', 'c', 'd'];

type Props = {
  collections: GemsCollectionsState;
  onOpenCollection: (id: string) => void;
  onCreateCollection: () => void;
  limit?: number;
};

function CollectionsGrid({ collections, onOpenCollection, onCreateCollection, limit }: Props) {
  if (collections.loading) {
    return (
      <ResponsiveGrid
        items={SKELETON_KEYS}
        keyOf={(key) => key}
        renderItem={() => <Skeleton className="aspect-square w-full rounded-xl bg-border/40" />}
      />
    );
  }

  if (collections.isError) {
    return (
      <QueryErrorState compact title="Couldn't load collections" onRetry={collections.retry} />
    );
  }

  if (collections.items.length === 0) return <EmptyCollectionsCard onCreate={onCreateCollection} />;

  return (
    <>
      <ResponsiveGrid
        items={limit == null ? collections.items : collections.items.slice(0, limit)}
        keyOf={(collection) => collection.id}
        renderItem={(collection) => (
          <CollectionCard
            collection={collection}
            fill
            onPress={() => onOpenCollection(collection.id)}
          />
        )}
      />
      {limit != null ? null : collections.isFetchNextPageError ? (
        <QueryListFooter isError onRetry={collections.fetchNextPage} />
      ) : (
        <LoadMoreButton
          visible={collections.hasNextPage}
          loading={collections.isFetchingNextPage}
          onPress={collections.fetchNextPage}
        />
      )}
    </>
  );
}

export default CollectionsGrid;
