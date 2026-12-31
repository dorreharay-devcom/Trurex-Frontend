export const SIGNED_URL_BATCH_WINDOW_MS = 16;
export const SIGNED_URL_MAX_BATCH_SIZE = 100;

export type SignPaths = (
  bucket: string,
  paths: readonly string[],
  expiresInSec: number,
) => Promise<ReadonlyMap<string, string>>;

type Batch = {
  paths: Set<string>;
  signed: Promise<ReadonlyMap<string, string>>;
  close: () => void;
};

const NOTHING_SIGNED: ReadonlyMap<string, string> = new Map();

function openBatch(signPaths: SignPaths, bucket: string, expiresInSec: number): Batch {
  const paths = new Set<string>();
  let close = () => {};
  const closed = new Promise<void>((resolve) => {
    close = resolve;
  });
  const signed = closed
    .then(() => signPaths(bucket, [...paths], expiresInSec))
    .catch(() => NOTHING_SIGNED);
  return { paths, signed, close };
}

export function createSignedUrlBatcher(
  signPaths: SignPaths,
  windowMs = SIGNED_URL_BATCH_WINDOW_MS,
  maxBatchSize = SIGNED_URL_MAX_BATCH_SIZE,
) {
  const open = new Map<string, Batch>();

  const closeBatch = (key: string, batch: Batch) => {
    if (open.get(key) === batch) open.delete(key);
    batch.close();
  };

  const batchFor = (key: string, bucket: string, expiresInSec: number): Batch => {
    const current = open.get(key);
    if (current) return current;
    const batch = openBatch(signPaths, bucket, expiresInSec);
    open.set(key, batch);
    setTimeout(() => closeBatch(key, batch), windowMs);
    return batch;
  };

  return async (bucket: string, path: string, expiresInSec: number): Promise<string | null> => {
    const key = `${bucket}:${expiresInSec}`;
    const batch = batchFor(key, bucket, expiresInSec);
    batch.paths.add(path);
    if (batch.paths.size >= maxBatchSize) closeBatch(key, batch);
    const signed = await batch.signed;
    return signed.get(path) ?? null;
  };
}
