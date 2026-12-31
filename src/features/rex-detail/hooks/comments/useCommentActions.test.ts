import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OfflineMutationBlockedError } from '~/shared/lib/network/assertOnline';
import { runCommentMutation } from './useCommentActions';

const toastError = vi.fn();

vi.mock('~/shared/lib/appToast', () => ({
  toastError: (...args: unknown[]) => toastError(...args),
  toastInfo: vi.fn(),
}));

describe('runCommentMutation', () => {
  beforeEach(() => {
    toastError.mockClear();
  });

  it('reports success without a toast', async () => {
    expect(await runCommentMutation('Comment failed', async () => {})).toBe(true);
    expect(toastError).not.toHaveBeenCalled();
  });

  it('reports failure and toasts the error message', async () => {
    const posted = await runCommentMutation('Comment failed', async () => {
      throw new Error('Comment cannot be empty');
    });
    expect(posted).toBe(false);
    expect(toastError).toHaveBeenCalledWith('Comment failed', 'Comment cannot be empty');
  });

  it('reports an offline block as a failure without a second toast', async () => {
    const posted = await runCommentMutation('Comment failed', async () => {
      throw new OfflineMutationBlockedError();
    });
    expect(posted).toBe(false);
    expect(toastError).not.toHaveBeenCalled();
  });
});
