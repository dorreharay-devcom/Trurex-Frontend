import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createSignedUrlBatcher,
  SIGNED_URL_BATCH_WINDOW_MS,
  type SignPaths,
} from '~/shared/lib/storage/signedUrlBatch';

function signerFor(signedPaths: readonly string[]) {
  return vi.fn<SignPaths>(async (bucket, paths) => {
    const allowed = new Set(signedPaths);
    return new Map(
      paths
        .filter((path) => allowed.has(path))
        .map((path) => [path, `https://cdn/${bucket}/${path}`]),
    );
  });
}

describe('createSignedUrlBatcher', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('signs every path requested within the window in one call', async () => {
    const signPaths = signerFor(['a.jpg', 'b.jpg']);
    const sign = createSignedUrlBatcher(signPaths);

    const first = sign('rex-images', 'a.jpg', 3600);
    const second = sign('rex-images', 'b.jpg', 3600);
    await vi.advanceTimersByTimeAsync(SIGNED_URL_BATCH_WINDOW_MS);

    await expect(first).resolves.toBe('https://cdn/rex-images/a.jpg');
    await expect(second).resolves.toBe('https://cdn/rex-images/b.jpg');
    expect(signPaths).toHaveBeenCalledTimes(1);
    expect(signPaths).toHaveBeenCalledWith('rex-images', ['a.jpg', 'b.jpg'], 3600);
  });

  it('asks for a repeated path once and answers every caller', async () => {
    const signPaths = signerFor(['a.jpg']);
    const sign = createSignedUrlBatcher(signPaths);

    const first = sign('rex-images', 'a.jpg', 3600);
    const second = sign('rex-images', 'a.jpg', 3600);
    await vi.advanceTimersByTimeAsync(SIGNED_URL_BATCH_WINDOW_MS);

    await expect(first).resolves.toBe('https://cdn/rex-images/a.jpg');
    await expect(second).resolves.toBe('https://cdn/rex-images/a.jpg');
    expect(signPaths).toHaveBeenCalledWith('rex-images', ['a.jpg'], 3600);
  });

  it('keeps buckets and expiry times in separate calls', async () => {
    const signPaths = signerFor(['a.jpg']);
    const sign = createSignedUrlBatcher(signPaths);

    void sign('rex-images', 'a.jpg', 3600);
    void sign('user-avatars', 'a.jpg', 3600);
    void sign('rex-images', 'a.jpg', 60);
    await vi.advanceTimersByTimeAsync(SIGNED_URL_BATCH_WINDOW_MS);

    expect(signPaths).toHaveBeenCalledTimes(3);
  });

  it('resolves null for a path the signer could not sign', async () => {
    const sign = createSignedUrlBatcher(signerFor(['a.jpg']));

    const missing = sign('rex-images', 'gone.jpg', 3600);
    await vi.advanceTimersByTimeAsync(SIGNED_URL_BATCH_WINDOW_MS);

    await expect(missing).resolves.toBeNull();
  });

  it('resolves null for every path when the signer fails', async () => {
    const sign = createSignedUrlBatcher(vi.fn<SignPaths>().mockRejectedValue(new Error('offline')));

    const first = sign('rex-images', 'a.jpg', 3600);
    const second = sign('rex-images', 'b.jpg', 3600);
    await vi.advanceTimersByTimeAsync(SIGNED_URL_BATCH_WINDOW_MS);

    await expect(first).resolves.toBeNull();
    await expect(second).resolves.toBeNull();
  });

  it('resolves null for every path when the signer throws before returning a promise', async () => {
    const sign = createSignedUrlBatcher(
      vi.fn<SignPaths>(() => {
        throw new Error('no client');
      }),
    );

    const first = sign('rex-images', 'a.jpg', 3600);
    await vi.advanceTimersByTimeAsync(SIGNED_URL_BATCH_WINDOW_MS);

    await expect(first).resolves.toBeNull();
  });

  it('sends a full batch at once and starts a new one for later paths', async () => {
    const signPaths = signerFor(['a.jpg', 'b.jpg', 'c.jpg']);
    const sign = createSignedUrlBatcher(signPaths, SIGNED_URL_BATCH_WINDOW_MS, 2);

    const first = sign('rex-images', 'a.jpg', 3600);
    const second = sign('rex-images', 'b.jpg', 3600);
    await expect(first).resolves.toBe('https://cdn/rex-images/a.jpg');
    await expect(second).resolves.toBe('https://cdn/rex-images/b.jpg');
    expect(signPaths).toHaveBeenCalledTimes(1);

    const third = sign('rex-images', 'c.jpg', 3600);
    await vi.advanceTimersByTimeAsync(SIGNED_URL_BATCH_WINDOW_MS);

    await expect(third).resolves.toBe('https://cdn/rex-images/c.jpg');
    expect(signPaths).toHaveBeenCalledTimes(2);
    expect(signPaths).toHaveBeenLastCalledWith('rex-images', ['c.jpg'], 3600);
  });
});
