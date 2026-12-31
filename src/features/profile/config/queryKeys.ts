export type ProfileQueryKey = readonly ['userProfile', 'user' | 'handle', string | null];

export const PROFILE_QUERY_KEYS = {
  byUserId: (userId: string | null | undefined): ProfileQueryKey => [
    'userProfile',
    'user',
    userId ?? null,
  ],
  byHandle: (handle: string): ProfileQueryKey => ['userProfile', 'handle', handle],
  editable: (userId: string | null | undefined) => ['editableProfile', userId ?? null] as const,
  blockedUsers: (viewerId: string | null | undefined) =>
    ['blocked-users', viewerId || 'guest'] as const,
};
