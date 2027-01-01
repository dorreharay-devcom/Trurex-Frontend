import type { IdentityVerificationState } from '~/features/identity-verification/types/verification';

type Params = {
  verified: boolean | undefined;
  pending: boolean;
  loading: boolean;
};

export function resolveVerificationState({
  verified,
  pending,
  loading,
}: Params): IdentityVerificationState {
  if (verified) return 'verified';
  if (pending) return 'verifying';
  if (verified === false) return 'unverified';
  return loading ? 'loading' : 'unknown';
}
