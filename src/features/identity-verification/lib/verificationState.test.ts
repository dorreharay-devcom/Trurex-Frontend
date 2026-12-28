import { describe, expect, it } from 'vitest';
import { resolveVerificationState } from '~/features/identity-verification/lib/verificationState';

describe('resolveVerificationState', () => {
  it('is unknown until the status loads', () => {
    expect(resolveVerificationState({ verified: undefined, pending: false })).toBe('unknown');
  });

  it('reports verified over everything else', () => {
    expect(resolveVerificationState({ verified: true, pending: false })).toBe('verified');
    expect(resolveVerificationState({ verified: true, pending: true })).toBe('verified');
  });

  it('reports verifying while a run is in flight', () => {
    expect(resolveVerificationState({ verified: false, pending: true })).toBe('verifying');
  });

  it('reports unverified otherwise', () => {
    expect(resolveVerificationState({ verified: false, pending: false })).toBe('unverified');
  });
});
