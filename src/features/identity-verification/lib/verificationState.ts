import type { IdentityVerificationState } from '~/features/identity-verification/types/verification';

type Params = {
  verified: boolean | undefined;
  pending: boolean;
};

export function resolveVerificationState({ verified, pending }: Params): IdentityVerificationState {
  if (verified) return 'verified';
  if (pending) return 'verifying';
  if (verified === undefined) return 'unknown';
  return 'unverified';
}
