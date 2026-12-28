import { DiditSdk } from '@didit-protocol/sdk-web';
import { toDiditOutcome } from '~/features/identity-verification/lib/diditOutcome';
import type {
  DiditOutcome,
  DiditSession,
} from '~/features/identity-verification/types/verification';

export function launchDiditVerification(session: DiditSession): Promise<DiditOutcome> {
  return new Promise((resolve, reject) => {
    DiditSdk.shared.onComplete = (result) => resolve(toDiditOutcome(result));
    DiditSdk.shared
      .startVerification({ url: session.url, configuration: { closeModalOnComplete: true } })
      .catch(reject);
  });
}
