import { describe, expect, it } from 'vitest';
import { VERIFICATION_FEEDBACK } from '~/features/identity-verification/config/copy';
import {
  sessionErrorFeedback,
  verificationFeedback,
} from '~/features/identity-verification/lib/verificationFeedback';

describe('verificationFeedback', () => {
  it('confirms approval once the badge is live, otherwise says it is on the way', () => {
    expect(verificationFeedback({ outcome: { kind: 'approved' }, verified: true })).toBe(
      VERIFICATION_FEEDBACK.verified,
    );
    expect(verificationFeedback({ outcome: { kind: 'approved' }, verified: false })).toBe(
      VERIFICATION_FEEDBACK.submitted,
    );
  });

  it('explains review and rejection', () => {
    expect(verificationFeedback({ outcome: { kind: 'pending' }, verified: false })).toBe(
      VERIFICATION_FEEDBACK.inReview,
    );
    expect(verificationFeedback({ outcome: { kind: 'declined' }, verified: false })).toBe(
      VERIFICATION_FEEDBACK.declined,
    );
  });

  it('surfaces the SDK error message when there is one', () => {
    expect(
      verificationFeedback({
        outcome: { kind: 'failed', message: 'Camera access denied.' },
        verified: false,
      }),
    ).toEqual({ ...VERIFICATION_FEEDBACK.failed, message: 'Camera access denied.' });
    expect(
      verificationFeedback({ outcome: { kind: 'failed', message: null }, verified: false }),
    ).toEqual(VERIFICATION_FEEDBACK.failed);
  });

  it('stays silent when the user cancels', () => {
    expect(verificationFeedback({ outcome: { kind: 'cancelled' }, verified: false })).toBeNull();
  });
});

describe('sessionErrorFeedback', () => {
  it('maps known session errors and leaves the rest to the generic toast', () => {
    expect(sessionErrorFeedback('alreadyVerified')).toBe(VERIFICATION_FEEDBACK.alreadyVerified);
    expect(sessionErrorFeedback('unavailable')).toBe(VERIFICATION_FEEDBACK.unavailable);
    expect(sessionErrorFeedback('unknown')).toBeNull();
  });
});
