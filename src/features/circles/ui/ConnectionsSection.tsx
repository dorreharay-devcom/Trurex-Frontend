import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  CIRCLE_ADDABLE_TABS,
  CONNECTION_PHASE,
  CONNECTION_TAB,
} from '~/features/circles/config/connections';
import { useScopedConnections } from '~/features/circles/hooks/useScopedConnections';
import type { ConnectionScopeTab } from '~/features/circles/types/connections';
import RowSkeletonList from '~/shared/ui/primitives/RowSkeletonList';
import NetworkConnectionRow from '~/features/circles/ui/common/rows/NetworkConnectionRow';
import ConnectionEmptyState from '~/features/circles/ui/connections/ConnectionEmptyState';
import ConnectionScopeTabs from '~/features/circles/ui/connections/ConnectionScopeTabs';
import ConnectionSearchField from '~/features/circles/ui/connections/ConnectionSearchField';
import ListShowMoreRow from '~/shared/ui/primitives/ListShowMoreRow';
import PeopleYouMayKnowSection from '~/features/circles/ui/people/PeopleYouMayKnowSection';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';

const PAGE_STEP = 5;

const TAB_ORDER: readonly ConnectionScopeTab[] = [
  CONNECTION_TAB.trusted,
  CONNECTION_TAB.followers,
  CONNECTION_TAB.following,
];

type Props = {
  userId: string;
  onUserPress?: (userId: string) => void;
  onAddToCircle: (row: NetworkUserRow) => void;
};

const ConnectionsSection = ({ userId, onUserPress, onAddToCircle }: Props) => {
  const scoped = useScopedConnections({ userId, enabled: true, tabs: TAB_ORDER });
  const allowAddToCircle = CIRCLE_ADDABLE_TABS.includes(scoped.tab);
  const [limit, setLimit] = useState(PAGE_STEP);
  const canShowMore = scoped.rows.length > limit || scoped.hasNextPage;

  const changeTab = (tab: ConnectionScopeTab) => {
    setLimit(PAGE_STEP);
    scoped.setTab(tab);
  };

  const showMore = () => {
    const next = limit + PAGE_STEP;
    setLimit(next);
    if (next >= scoped.rows.length) scoped.fetchNextPage();
  };

  return (
    <View className="mt-10">
      <Text accessibilityRole="header" className="mb-3 text-base font-semibold text-foreground">
        Connections
      </Text>

      <ConnectionScopeTabs
        tabs={TAB_ORDER}
        active={scoped.tab}
        onChange={changeTab}
        byTab={scoped.byTab}
      />
      <ConnectionSearchField {...scoped.search} />

      {scoped.phase === CONNECTION_PHASE.loading && <RowSkeletonList count={4} className="gap-2" />}

      {scoped.phase === CONNECTION_PHASE.error && (
        <QueryErrorState title="Couldn't load connections" onRetry={scoped.retry} />
      )}

      {scoped.phase === CONNECTION_PHASE.rows && (
        <View className="gap-2">
          <View className="overflow-hidden rounded-xl border border-border bg-card">
            {scoped.rows.slice(0, limit).map((row, index) => (
              <NetworkConnectionRow
                key={row.user_id}
                row={row}
                divider={index > 0}
                onAddToCircle={allowAddToCircle ? () => onAddToCircle(row) : undefined}
                onUserPress={onUserPress}
              />
            ))}
            {canShowMore ? <ListShowMoreRow onPress={showMore} /> : null}
          </View>
          {scoped.isFetchNextPageError ? (
            <QueryListFooter isError onRetry={scoped.fetchNextPage} />
          ) : null}
        </View>
      )}

      <ConnectionEmptyState phase={scoped.phase} />

      <PeopleYouMayKnowSection enabled onUserPress={onUserPress} />
    </View>
  );
};

export default ConnectionsSection;
