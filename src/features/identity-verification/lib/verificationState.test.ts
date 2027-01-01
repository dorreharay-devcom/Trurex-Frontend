import { describe, expect, it } from 'vitest';
import { resolveVerificationState } from '~/features/identity-verification/lib/verificationState';

describe('resolveVerificationState', () => {
  it('is loading while the status is still on its way', () => {
    expect(resolveVerificationState({ verified: undefined, pending: false, loading: true })).toBe(
      'loading',
    );
  });

  it('is unknown when the status could not be loaded', () => {
    expect(resolveVerificationState({ verified: undefined, pending: false, loading: false })).toBe(
      'unknown',
    );
  });

  it('reports verified over everything else', () => {
    expect(resolveVerificationState({ verified: true, pending: false, loading: false })).toBe(
      'verified',
    );
    expect(resolveVerificationState({ verified: true, pending: true, loading: true })).toBe(
      'verified',
    );
  });

  it('reports verifying while a run is in flight', () => {
    expect(resolveVerificationState({ verified: false, pending: true, loading: false })).toBe(
      'verifying',
    );
    expect(resolveVerificationState({ verified: undefined, pending: true, loading: true })).toBe(
      'verifying',
    );
  });

  it('reports unverified once the status is known, even while a refresh loads', () => {
    expect(resolveVerificationState({ verified: false, pending: false, loading: false })).toBe(
      'unverified',
    );
    expect(resolveVerificationState({ verified: false, pending: false, loading: true })).toBe(
      'unverified',
    );
  });
});
