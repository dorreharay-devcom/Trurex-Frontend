import { describe, expect, it } from 'vitest';
import { toDiditOutcome } from '~/features/identity-verification/lib/diditOutcome';

describe('toDiditOutcome', () => {
  it('maps completed sessions by status', () => {
    expect(toDiditOutcome({ type: 'completed', session: { status: 'Approved' } })).toEqual({
      kind: 'approved',
    });
    expect(toDiditOutcome({ type: 'completed', session: { status: 'Pending' } })).toEqual({
      kind: 'pending',
    });
    expect(toDiditOutcome({ type: 'completed', session: { status: 'Declined' } })).toEqual({
      kind: 'declined',
    });
  });

  it('treats a completed session with an unknown or missing status as pending', () => {
    expect(toDiditOutcome({ type: 'completed', session: { status: 'In Review' } })).toEqual({
      kind: 'pending',
    });
    expect(toDiditOutcome({ type: 'completed' })).toEqual({ kind: 'pending' });
  });

  it('maps cancellation regardless of the session', () => {
    expect(toDiditOutcome({ type: 'cancelled' })).toEqual({ kind: 'cancelled' });
    expect(toDiditOutcome({ type: 'cancelled', session: { status: 'Approved' } })).toEqual({
      kind: 'cancelled',
    });
  });

  it('keeps the SDK error message for failures', () => {
    expect(
      toDiditOutcome({ type: 'failed', error: { message: ' Your session has expired. ' } }),
    ).toEqual({ kind: 'failed', message: 'Your session has expired.' });
    expect(toDiditOutcome({ type: 'failed', error: { message: '  ' } })).toEqual({
      kind: 'failed',
      message: null,
    });
    expect(toDiditOutcome({ type: 'failed' })).toEqual({ kind: 'failed', message: null });
  });
});
