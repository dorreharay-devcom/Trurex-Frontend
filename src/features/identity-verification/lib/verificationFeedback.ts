import { VERIFICATION_FEEDBACK } from '~/features/identity-verification/config/copy';
import type {
  DiditSessionErrorKind,
  VerificationFeedback,
  VerificationRun,
} from '~/features/identity-verification/types/verification';

export function verificationFeedback({
  outcome,
  verified,
}: VerificationRun): VerificationFeedback | null {
  switch (outcome.kind) {
    case 'approved':
      return verified ? VERIFICATION_FEEDBACK.verified : VERIFICATION_FEEDBACK.submitted;
    case 'pending':
      return VERIFICATION_FEEDBACK.inReview;
    case 'declined':
      return VERIFICATION_FEEDBACK.declined;
    case 'failed':
      return {
        ...VERIFICATION_FEEDBACK.failed,
        message: outcome.message ?? VERIFICATION_FEEDBACK.failed.message,
      };
    case 'cancelled':
      return null;
  }
}

const SESSION_ERROR_FEEDBACK: Readonly<Record<DiditSessionErrorKind, VerificationFeedback | null>> =
  {
    alreadyVerified: VERIFICATION_FEEDBACK.alreadyVerified,
    unavailable: VERIFICATION_FEEDBACK.unavailable,
    unknown: null,
  };

export function sessionErrorFeedback(kind: DiditSessionErrorKind): VerificationFeedback | null {
  return SESSION_ERROR_FEEDBACK[kind];
}
