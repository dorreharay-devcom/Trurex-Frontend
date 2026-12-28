export type ProfileQueryKey = readonly ['userProfile', 'user' | 'handle', string | null];

export const PROFILE_QUERY_KEYS = {
  byUserId: (userId: string | null | undefined): ProfileQueryKey => [
    'userProfile',
    'user',
    userId ?? null,
  ],
  byHandle: (handle: string): ProfileQueryKey => ['userProfile', 'handle', handle],
};
