import { CIRCLE_QUERY_KEYS } from '~/shared/config/queryKeys';
import type { ConnectionScopeTab } from '~/features/circles/types/connections';
import type { SearchUsersScope } from '~/features/circles/types/networkUser';

const CONNECTION_QUERY_KEY_BY_TAB = {
  trusted: ['trusted_users'],
  followers: ['user_followers'],
  following: ['user_following'],
} as const satisfies Record<ConnectionScopeTab, readonly [string]>;

export const CIRCLES_QUERY_KEYS = {
  myCircles: CIRCLE_QUERY_KEYS.myCircles,
  circleMembers: (circleId: string) => ['circleMembers', circleId] as const,
  peopleSuggestions: ['people_suggestions'],
  connectionSearch: (scope: SearchUsersScope, subjectUserId: string | undefined, query: string) =>
    ['scopedConnectionUsers', scope, subjectUserId, query] as const,
  connections: (tab: ConnectionScopeTab, subjectUserId: string | undefined, pageLimit: number) =>
    [...CONNECTION_QUERY_KEY_BY_TAB[tab], subjectUserId, pageLimit] as const,
} as const;

export const CONNECTION_DEPENDENT_QUERY_KEYS = Object.values(CONNECTION_QUERY_KEY_BY_TAB);
