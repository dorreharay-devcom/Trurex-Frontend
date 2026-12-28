import React, { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { FlashList, type ListRenderItem } from '@shopify/flash-list';
import {
  CONNECTION_TAB_LABEL,
  USER_CONNECTION_EMPTY_LABEL,
  USER_CONNECTION_TABS,
  type UserConnectionTab,
} from '~/features/circles/config/connections';
import { useConnectionUsers } from '~/features/circles/hooks/data/useConnections';
import { connectionCountLabel } from '~/features/circles/lib/labels';
import type { ConnectionListState } from '~/features/circles/types/connections';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';
import NetworkConnectionRow from '~/features/circles/ui/common/rows/NetworkConnectionRow';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import RowSkeletonList from '~/shared/ui/primitives/RowSkeletonList';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';

const LIST_BOTTOM_PADDING = 48;

type Props = {
  userId: string;
  initialTab: UserConnectionTab;
  onUserPress: (userId: string) => void;
};

const keyExtractor = (row: NetworkUserRow) => row.user_id;

function tabLabel(tab: UserConnectionTab, list: ConnectionListState): string {
  if (list.isInitialLoading) return CONNECTION_TAB_LABEL[tab];
  return `${CONNECTION_TAB_LABEL[tab]} · ${connectionCountLabel(list.rows.length, list.hasNextPage)}`;
}

function ListEmpty({ tab, list }: { tab: UserConnectionTab; list: ConnectionListState }) {
  if (list.isInitialLoading) return <RowSkeletonList count={6} className="gap-2 px-4" />;
  if (list.isError) {
    return (
      <View className="px-4">
        <QueryErrorState title={`Couldn't load ${tab}`} onRetry={list.retry} />
      </View>
    );
  }
  return (
    <Text className="py-12 text-center text-sm text-muted-foreground">
      {USER_CONNECTION_EMPTY_LABEL[tab]}
    </Text>
  );
}

const UserConnectionsList = ({ userId, initialTab, onUserPress }: Props) => {
  const [tab, setTab] = useState<UserConnectionTab>(initialTab);
  const lists: Record<UserConnectionTab, ConnectionListState> = {
    followers: useConnectionUsers('followers', userId, true),
    following: useConnectionUsers('following', userId, true),
  };
  const list = lists[tab];
  const pull = usePullToRefresh(list.refresh);

  const renderItem = useCallback<ListRenderItem<NetworkUserRow>>(
    ({ item }) => (
      <View className="mb-2 px-4">
        <NetworkConnectionRow row={item} onUserPress={onUserPress} />
      </View>
    ),
    [onUserPress],
  );

  return (
    <View className="min-h-0 flex-1">
      <View className="px-4 pb-3 pt-4" style={webContainerStyle}>
        <SegmentedControl
          options={USER_CONNECTION_TABS.map((id) => ({ id, label: tabLabel(id, lists[id]) }))}
          value={tab}
          onChange={setTab}
        />
      </View>
      <FlashList
        key={tab}
        data={list.rows}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        refreshing={pull.refreshing}
        onRefresh={pull.onRefresh}
        onEndReached={list.fetchNextPage}
        onEndReachedThreshold={0.6}
        contentContainerStyle={[webContainerStyle, { paddingBottom: LIST_BOTTOM_PADDING }]}
        ListEmptyComponent={<ListEmpty tab={tab} list={list} />}
        ListFooterComponent={
          list.rows.length > 0 ? (
            <View className="px-4">
              <QueryListFooter
                loading={list.isFetchingNextPage}
                isError={list.isFetchNextPageError}
                onRetry={list.fetchNextPage}
              />
            </View>
          ) : null
        }
        drawDistance={500}
      />
    </View>
  );
};

export default UserConnectionsList;
