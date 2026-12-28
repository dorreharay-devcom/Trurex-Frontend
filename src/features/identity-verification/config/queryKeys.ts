import { IDENTITY_VERIFICATION_QUERY_KEY_ROOT } from '~/shared/config/queryKeys';

export const IDENTITY_VERIFICATION_QUERY_KEYS = {
  status: (userId: string | undefined) =>
    [...IDENTITY_VERIFICATION_QUERY_KEY_ROOT, userId ?? 'no-session'] as const,
};
