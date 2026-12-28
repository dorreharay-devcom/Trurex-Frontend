import type { DiditOutcome } from '~/features/identity-verification/types/verification';

export type DiditSdkResult = {
  type: 'completed' | 'cancelled' | 'failed';
  session?: { status: string };
  error?: { message?: string };
};

const COMPLETED_OUTCOMES: Readonly<Record<string, DiditOutcome>> = {
  Approved: { kind: 'approved' },
  Pending: { kind: 'pending' },
  Declined: { kind: 'declined' },
};

export function toDiditOutcome(result: DiditSdkResult): DiditOutcome {
  if (result.type === 'cancelled') return { kind: 'cancelled' };
  if (result.type === 'failed') {
    return { kind: 'failed', message: result.error?.message?.trim() || null };
  }
  return COMPLETED_OUTCOMES[result.session?.status ?? ''] ?? { kind: 'pending' };
}
