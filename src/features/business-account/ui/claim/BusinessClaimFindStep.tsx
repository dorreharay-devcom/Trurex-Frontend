import React from 'react';
import { Text, View, type ViewStyle } from 'react-native';
import type { ListRenderItem } from '@shopify/flash-list';
import SheetHeader from '~/shared/ui/overlay/SheetHeader';
import SelectableSheetRow from '~/features/collections/ui/common/SelectableSheetRow';
import SelectableSheetRowSkeleton from '~/features/collections/ui/common/SelectableSheetRowSkeleton';
import SearchQueryField from '~/shared/ui/primitives/SearchQueryField';
import { CLAIM_SEARCH_MIN_LENGTH } from '~/features/business-account/config/claim';
import { useBusinessClaimSearch } from '~/features/business-account/hooks/useBusinessClaimSearch';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { FeedList } from '~/shared/ui/layout/FeedList';
import { RexCoverThumbnail } from '~/shared/ui/media/RexCoverThumbnail';
import { LoadMoreButton } from '~/shared/ui/primitives/LoadMoreButton';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';

const RESULTS_CONTENT_STYLE: ViewStyle = {
  ...webContainerStyle,
  paddingHorizontal: 12,
  paddingBottom: 12,
};

type Props = {
  onPick: (rexId: string, title: string) => void;
  onCancel: () => void;
};

type Search = ReturnType<typeof useBusinessClaimSearch>;
type SearchRow = Search['rows'][number];

const NO_RESULTS: SearchRow[] = [];

function resultKey(rec: SearchRow): string {
  return rec.id;
}

function ResultGap() {
  return <View className="h-0.5" />;
}

function hasResults(search: Search): boolean {
  return !search.isIdle && !search.isSearching && !search.isError;
}

function SearchStatus({ search }: { search: Search }) {
  if (search.isIdle) {
    return (
      <Text className="py-6 text-center text-sm text-muted-foreground">
        {`Type at least ${CLAIM_SEARCH_MIN_LENGTH} letters of your business name.`}
      </Text>
    );
  }
  if (search.isSearching) {
    return <SelectableSheetRowSkeleton />;
  }
  if (search.isError) {
    return <QueryErrorState title="Couldn't search" compact onRetry={search.retry} />;
  }
  return (
    <Text className="py-6 text-center text-sm text-muted-foreground">
      No Rex mention this business yet.
    </Text>
  );
}

function BusinessClaimFindStep({ onPick, onCancel }: Props) {
  const search = useBusinessClaimSearch();
  const rows = hasResults(search) ? search.rows : NO_RESULTS;

  const renderResult: ListRenderItem<SearchRow> = ({ item: rec }) => (
    <SelectableSheetRow
      thumbnail={<RexCoverThumbnail rec={rec} className="h-10 w-10 rounded-lg" />}
      title={rec.title}
      subtitle={rec.locationText ?? rec.location ?? rec.category}
      selected={false}
      onPress={() => onPick(rec.id, rec.title)}
    />
  );

  return (
    <>
      <SheetHeader
        title="Find my business"
        actionLabel="Cancel"
        busy={false}
        onAction={onCancel}
        className="pb-3"
      />
      <View className="px-3 pt-3">
        <SearchQueryField
          value={search.query}
          onChangeText={search.setQuery}
          placeholder="Search by business name"
        />
      </View>
      <View className="min-h-0 flex-1">
        <FeedList
          data={rows}
          keyExtractor={resultKey}
          renderItem={renderResult}
          ItemSeparatorComponent={ResultGap}
          ListEmptyComponent={<SearchStatus search={search} />}
          ListFooterComponent={
            rows.length > 0 ? (
              <LoadMoreButton
                visible={search.hasNextPage}
                loading={search.isFetchingNextPage}
                onPress={search.fetchNextPage}
              />
            ) : null
          }
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={RESULTS_CONTENT_STYLE}
        />
      </View>
    </>
  );
}

export default BusinessClaimFindStep;
