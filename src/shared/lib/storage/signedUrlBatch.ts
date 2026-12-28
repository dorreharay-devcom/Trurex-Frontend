export const SIGNED_URL_BATCH_WINDOW_MS = 16;
export const SIGNED_URL_MAX_BATCH_SIZE = 100;

export type SignPaths = (
  bucket: string,
  paths: readonly string[],
  expiresInSec: number,
) => Promise<ReadonlyMap<string, string>>;

type Waiter = (url: string | null) => void;

type Batch = {
  bucket: string;
  expiresInSec: number;
  waiters: Map<string, Waiter[]>;
};

export function createSignedUrlBatcher(
  signPaths: SignPaths,
  windowMs = SIGNED_URL_BATCH_WINDOW_MS,
  maxBatchSize = SIGNED_URL_MAX_BATCH_SIZE,
) {
  const open = new Map<string, Batch>();

  const flush = async (key: string, batch: Batch) => {
    if (open.get(key) !== batch) return;
    open.delete(key);
    const signed = await signPaths(
      batch.bucket,
      [...batch.waiters.keys()],
      batch.expiresInSec,
    ).catch(() => new Map<string, string>());
    for (const [path, waiters] of batch.waiters) {
      const url = signed.get(path) ?? null;
      for (const resolve of waiters) resolve(url);
    }
  };

  const openBatch = (key: string, bucket: string, expiresInSec: number): Batch => {
    const batch: Batch = { bucket, expiresInSec, waiters: new Map() };
    open.set(key, batch);
    setTimeout(() => void flush(key, batch), windowMs);
    return batch;
  };

  return (bucket: string, path: string, expiresInSec: number): Promise<string | null> =>
    new Promise((resolve) => {
      const key = `${bucket}:${expiresInSec}`;
      const batch = open.get(key) ?? openBatch(key, bucket, expiresInSec);
      batch.waiters.set(path, [...(batch.waiters.get(path) ?? []), resolve]);
      if (batch.waiters.size >= maxBatchSize) void flush(key, batch);
    });
}
