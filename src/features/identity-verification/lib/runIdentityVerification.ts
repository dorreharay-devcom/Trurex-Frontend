import { VERIFIED_POLLING } from '~/features/identity-verification/config/verification';
import { waitForVerified } from '~/features/identity-verification/lib/waitForVerified';
import type {
  DiditOutcome,
  DiditSession,
  VerificationRun,
} from '~/features/identity-verification/types/verification';

type Steps = {
  createSession: () => Promise<DiditSession>;
  launch: (session: DiditSession) => Promise<DiditOutcome>;
  checkVerified: () => Promise<boolean>;
};

export async function runIdentityVerification({
  createSession,
  launch,
  checkVerified,
}: Steps): Promise<VerificationRun> {
  const outcome = await launch(await createSession());
  const verified =
    outcome.kind === 'approved' && (await waitForVerified(checkVerified, VERIFIED_POLLING));
  return { outcome, verified };
}
