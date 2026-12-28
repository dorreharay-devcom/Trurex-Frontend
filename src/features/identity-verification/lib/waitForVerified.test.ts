import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { waitForVerified } from '~/features/identity-verification/lib/waitForVerified';

const OPTIONS = { attempts: 3, intervalMs: 1000 };

describe('waitForVerified', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('resolves as soon as the check passes', async () => {
    const check = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const result = waitForVerified(check, OPTIONS);
    await vi.advanceTimersByTimeAsync(1000);
    await expect(result).resolves.toBe(true);
    expect(check).toHaveBeenCalledTimes(2);
  });

  it('gives up after the last attempt without waiting again', async () => {
    const check = vi.fn().mockResolvedValue(false);
    const result = waitForVerified(check, OPTIONS);
    await vi.advanceTimersByTimeAsync(2000);
    await expect(result).resolves.toBe(false);
    expect(check).toHaveBeenCalledTimes(3);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('treats a failing check as not verified yet', async () => {
    const check = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(true);
    const result = waitForVerified(check, OPTIONS);
    await vi.advanceTimersByTimeAsync(1000);
    await expect(result).resolves.toBe(true);
  });
});
