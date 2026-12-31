import React, { useCallback, useMemo } from 'react';
import { Text, View } from 'react-native';
import type { ListRenderItem } from '@shopify/flash-list';
import AddToCollectionSheet from '~/features/collections/ui/AddToCollectionSheet';
import { GEMS_TAB, type GemsTab } from '~/features/gems/config/tabs';
import { useAddToCollectionSheet } from '~/features/gems/hooks/useAddToCollectionSheet';
import { useRemoveUncollected } from '~/features/gems/hooks/useRemoveUncollected';
import type { UncollectedRexesState } from '~/features/gems/hooks/useUncollectedRexes';
import type { GemsTabCounts } from '~/features/gems/lib/tabs';
import { uncollectedRows, type UncollectedRow } from '~/features/gems/lib/uncollectedRows';
import GemsTopChrome from '~/features/gems/ui/GemsTopChrome';
import UncollectedEmpty from '~/features/gems/ui/UncollectedEmpty';
import UncollectedRexRow from '~/features/gems/ui/uncollected-rex-row/UncollectedRexRow';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';
import { tabScrollContentStyle } from '~/shared/lib/ui/styles';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';
import DestructiveActionConfirmModal from '~/shared/ui/destructive-confirm/DestructiveActionConfirmModal';
import { FeedList } from '~/shared/ui/layout/FeedList';
import ListShowMoreRow from '~/shared/ui/primitives/ListShowMoreRow';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';

type Props = {
  counts: GemsTabCounts;
  onChangeTab: (tab: GemsTab) => void;
  uncollected: UncollectedRexesState;
  onRecommendationPress?: (rec: Recommendation, options?: RecommendationOpenOptions) => void;
};

type UncollectedListFooterProps = {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  onShowMore: () => void;
};

function UncollectedListFooter({
  hasNextPage,
  isFetchingNextPage,
  isFetchNextPageError,
  onShowMore,
}: UncollectedListFooterProps) {
  return (
    <View className="px-4">
      {hasNextPage ? (
        <View className="overflow-hidden rounded-b-xl border-x border-b border-border bg-card">
          <ListShowMoreRow onPress={onShowMore} disabled={isFetchingNextPage} />
        </View>
      ) : null}
      {isFetchNextPageError ? <QueryListFooter isError onRetry={onShowMore} /> : null}
    </View>
  );
}

function removeMessage(target: Recommendation | null) {
  if (!target) return '';
  return `"${target.title}" will be removed from Uncollected Rex. You can save it again from Discover.`;
}

const keyExtractor = (row: UncollectedRow) => row.item.id;

function GemsSavedTab({ counts, onChangeTab, uncollected, onRecommendationPress }: Props) {
  const pull = usePullToRefresh(uncollected.refresh);
  const addToCollection = useAddToCollectionSheet();
  const removal = useRemoveUncollected();
  const openAddToCollection = addToCollection.open;
  const askToRemove = removal.setTarget;
  const rows = useMemo(
    () => uncollectedRows(uncollected.items, uncollected.hasNextPage),
    [uncollected.items, uncollected.hasNextPage],
  );

  const renderItem = useCallback<ListRenderItem<UncollectedRow>>(
    ({ item: row }) => (
      <UncollectedRexRow
        item={row.item}
        position={row.position}
        onPress={onRecommendationPress ? () => onRecommendationPress(row.item) : undefined}
        onAdd={() => openAddToCollection(row.item)}
        onRemove={() => askToRemove(row.item)}
      />
    ),
    [onRecommendationPress, openAddToCollection, askToRemove],
  );

  return (
    <>
      <FeedList
        data={rows}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        refreshing={pull.refreshing}
        onRefresh={pull.onRefresh}
        contentContainerStyle={tabScrollContentStyle}
        ListHeaderComponent={
          <GemsTopChrome activeTab={GEMS_TAB.saved} counts={counts} onChangeTab={onChangeTab}>
            <Text className="-mb-1 text-sm text-muted-foreground">
              These Rex aren&apos;t in a collection yet. You can add each one to any of your
              collections.
            </Text>
          </GemsTopChrome>
        }
        ListEmptyComponent={
          <UncollectedEmpty
            loading={uncollected.loading}
            isError={uncollected.isError}
            onRetry={uncollected.retry}
          />
        }
        ListFooterComponent={
          <UncollectedListFooter
            hasNextPage={uncollected.hasNextPage}
            isFetchingNextPage={uncollected.isFetchingNextPage}
            isFetchNextPageError={uncollected.isFetchNextPageError}
            onShowMore={uncollected.fetchNextPage}
          />
        }
        drawDistance={400}
      />

      <AddToCollectionSheet
        open={!!addToCollection.rec}
        rec={addToCollection.rec}
        onClose={addToCollection.close}
      />

      <DestructiveActionConfirmModal
        visible={removal.target != null}
        title="Remove from saved?"
        message={removeMessage(removal.target)}
        confirmLabel="Remove"
        pending={removal.pending}
        onCancel={removal.cancel}
        onConfirm={() => void removal.confirm()}
      />
    </>
  );
}

export default GemsSavedTab;
