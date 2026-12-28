import { toDiditOutcome } from '~/features/identity-verification/lib/diditOutcome';
import type {
  DiditOutcome,
  DiditSession,
} from '~/features/identity-verification/types/verification';

export async function launchDiditVerification(session: DiditSession): Promise<DiditOutcome> {
  const { startVerification } = await import('@didit-protocol/sdk-react-native');
  return toDiditOutcome(await startVerification(session.sessionToken, { closeOnComplete: true }));
}
