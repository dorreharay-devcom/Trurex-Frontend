import { describe, expect, it, vi } from 'vitest';
import { runIdentityVerification } from '~/features/identity-verification/lib/runIdentityVerification';
import type { DiditOutcome } from '~/features/identity-verification/types/verification';

const SESSION = { sessionToken: 'tok', sessionId: 'sess', url: 'https://verify.didit.me/s/tok' };

function steps(outcome: DiditOutcome, verified = true) {
  return {
    createSession: vi.fn().mockResolvedValue(SESSION),
    launch: vi.fn().mockResolvedValue(outcome),
    checkVerified: vi.fn().mockResolvedValue(verified),
  };
}

describe('runIdentityVerification', () => {
  it('launches Didit with the created session and waits for the webhook when approved', async () => {
    const approved = steps({ kind: 'approved' });
    await expect(runIdentityVerification(approved)).resolves.toEqual({
      outcome: { kind: 'approved' },
      verified: true,
    });
    expect(approved.launch).toHaveBeenCalledWith(SESSION);
    expect(approved.checkVerified).toHaveBeenCalledTimes(1);
  });

  it('does not poll for outcomes other than approved', async () => {
    const outcomes: DiditOutcome[] = [
      { kind: 'pending' },
      { kind: 'declined' },
      { kind: 'cancelled' },
      { kind: 'failed', message: null },
    ];
    for (const outcome of outcomes) {
      const run = steps(outcome);
      await expect(runIdentityVerification(run)).resolves.toEqual({ outcome, verified: false });
      expect(run.checkVerified).not.toHaveBeenCalled();
    }
  });

  it('stops before launching when the session cannot be created', async () => {
    const run = steps({ kind: 'approved' });
    run.createSession.mockRejectedValue(new Error('502'));
    await expect(runIdentityVerification(run)).rejects.toThrow('502');
    expect(run.launch).not.toHaveBeenCalled();
  });
});
