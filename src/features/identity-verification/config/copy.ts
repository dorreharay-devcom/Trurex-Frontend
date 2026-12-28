import type { VerificationFeedback } from '~/features/identity-verification/types/verification';

export const IDENTITY_VERIFICATION_ROW_COPY = {
  unverified: {
    label: 'Verify identity',
    hint: 'Scan your ID and a selfie to get the verified badge',
  },
  verifying: {
    label: 'Verify identity',
    hint: 'Checking your verification…',
  },
  verified: {
    label: 'Identity verified',
    hint: 'Your profile shows the verified badge',
  },
} as const;

export const VERIFICATION_START_FAILED_TITLE = 'Could not start verification';

export const VERIFICATION_FEEDBACK = {
  verified: {
    tone: 'success',
    title: 'You’re verified',
    message: 'Your profile now shows the verified badge.',
  },
  submitted: {
    tone: 'info',
    title: 'Verification submitted',
    message: 'Your badge will appear shortly.',
  },
  inReview: {
    tone: 'info',
    title: 'Verification in review',
    message: 'We’ll add your badge once it’s approved.',
  },
  declined: {
    tone: 'error',
    title: 'Verification not approved',
    message: 'Check your ID and try again.',
  },
  failed: {
    tone: 'error',
    title: 'Could not complete verification',
    message: 'Please try again.',
  },
  alreadyVerified: {
    tone: 'info',
    title: 'Already verified',
    message: 'Your profile already shows the verified badge.',
  },
  unavailable: {
    tone: 'error',
    title: 'Verification unavailable',
    message: 'Please try again later.',
  },
} as const satisfies Record<string, VerificationFeedback>;
