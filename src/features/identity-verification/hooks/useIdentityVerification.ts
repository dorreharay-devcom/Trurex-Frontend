import { useCallback } from 'react';
import {
  queryOptions,
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useAuth } from '~/features/auth/providers';
import { ACCOUNT_MODE } from '~/features/business-account/config/accountMode';
import { useMyProfiles } from '~/features/business-account/hooks/useMyProfiles';
import { findProfile } from '~/features/business-account/lib/accountKind';
import type { MyProfile } from '~/features/business-account/types/myProfile';
import { IdentityVerificationApi } from '~/features/identity-verification/api/identityVerificationApi';
import { VERIFICATION_START_FAILED_TITLE } from '~/features/identity-verification/config/copy';
import { IDENTITY_VERIFICATION_QUERY_KEYS } from '~/features/identity-verification/config/queryKeys';
import { diditSessionErrorKind } from '~/features/identity-verification/lib/diditSessionError';
import { launchDiditVerification } from '~/features/identity-verification/lib/launchDiditVerification';
import { runIdentityVerification } from '~/features/identity-verification/lib/runIdentityVerification';
import {
  sessionErrorFeedback,
  verificationFeedback,
} from '~/features/identity-verification/lib/verificationFeedback';
import { resolveVerificationState } from '~/features/identity-verification/lib/verificationState';
import type { VerificationFeedback } from '~/features/identity-verification/types/verification';
import { MY_PROFILES_QUERY_KEY_ROOT } from '~/shared/config/queryKeys';
import { toastError, toastInfo, toastSuccess } from '~/shared/lib/appToast';
import { mutationErrorToast } from '~/shared/lib/errors/restriction';
import { withOnlineMutation } from '~/shared/lib/network/assertOnline';

const TOAST_BY_TONE = {
  success: toastSuccess,
  info: toastInfo,
  error: toastError,
} as const;

const NO_PROFILES: readonly MyProfile[] = [];

function showFeedback({ tone, title, message }: VerificationFeedback) {
  TOAST_BY_TONE[tone](title, message);
}

function verificationStatusQuery(userId: string | undefined) {
  return queryOptions({
    queryKey: IDENTITY_VERIFICATION_QUERY_KEYS.status(userId),
    queryFn: userId ? () => IdentityVerificationApi.isVerified(userId) : skipToken,
  });
}

export function useIdentityVerification() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const userId = user?.id;
  const statusQuery = verificationStatusQuery(userId);
  const status = useQuery(statusQuery);
  const { data: profiles = NO_PROFILES, isPending: profilesPending } = useMyProfiles();
  const personalProfile = findProfile(profiles, ACCOUNT_MODE.personal);

  const mutationFn = withOnlineMutation('Verifying your identity', (verifyingUserId: string) =>
    runIdentityVerification({
      createSession: IdentityVerificationApi.createSession,
      launch: launchDiditVerification,
      checkVerified: () =>
        queryClient.fetchQuery({ ...verificationStatusQuery(verifyingUserId), staleTime: 0 }),
    }),
  );

  const { mutate, isPending } = useMutation({
    mutationFn,
    onSuccess: (run) => {
      const feedback = verificationFeedback(run);
      if (feedback) showFeedback(feedback);
      if (run.verified) {
        void queryClient.invalidateQueries({ queryKey: MY_PROFILES_QUERY_KEY_ROOT });
      }
    },
    onError: (error) => {
      const kind = diditSessionErrorKind(error);
      if (kind === 'alreadyVerified') {
        void queryClient.invalidateQueries({ queryKey: statusQuery.queryKey });
      }
      const feedback = sessionErrorFeedback(kind);
      if (feedback) showFeedback(feedback);
      else mutationErrorToast(VERIFICATION_START_FAILED_TITLE)(error);
    },
  });

  const start = useCallback(() => {
    if (userId) mutate(userId);
  }, [mutate, userId]);

  return {
    state: resolveVerificationState({
      verified: status.data ?? personalProfile?.verified,
      pending: isPending,
      loading: status.isPending || profilesPending,
    }),
    start,
  };
}
