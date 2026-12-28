import { DIDIT_SESSION_FUNCTION } from '~/features/identity-verification/config/verification';
import { toDiditSession } from '~/features/identity-verification/lib/diditSession';
import type { DiditSession } from '~/features/identity-verification/types/verification';
import { ProfileApi } from '~/features/profile/api/profileApi';
import { Backend, unwrap } from '~/shared/api/client';

export const IdentityVerificationApi = {
  createSession: async (): Promise<DiditSession> =>
    toDiditSession(
      unwrap(await Backend.functions.invoke(DIDIT_SESSION_FUNCTION, { method: 'POST' })),
    ),

  isVerified: async (userId: string): Promise<boolean> =>
    (await ProfileApi.getCurrentUser(userId)).verified === true,
};
