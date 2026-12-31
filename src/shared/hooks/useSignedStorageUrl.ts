import { useEffect, useState } from 'react';
import { trimmedString } from '~/shared/lib/data/guards';
import type { StorageImageTransform } from '~/shared/lib/media/imageTransform';
import {
  cacheSignedUrl,
  getCachedSignedUrl,
  resolveSignedUrlOnce,
  signedUrlCacheKey,
} from '~/shared/lib/storage/signedUrlCache';

const DEFAULT_EXPIRES_IN_SEC = 3600;

type SignedUrlEntry = { key: string; uri: string | null; failed: boolean };

export type SignedStorageUrl = {
  uri: string | null;
  loading: boolean;
  failed: boolean;
  cacheKey: string;
};

function normalizeObjectPath(bucket: string, objectPath: string): string {
  const raw = trimmedString(objectPath).replace(/^\/+/, '');
  const bucketPrefix = `${bucket}/`;
  return raw.startsWith(bucketPrefix) ? raw.slice(bucketPrefix.length) : raw;
}

function cachedEntry(key: string): SignedUrlEntry | null {
  const uri = key ? getCachedSignedUrl(key) : null;
  return uri ? { key, uri, failed: false } : null;
}

export function useSignedStorageUrl(
  bucket: string,
  objectPath: string,
  expiresInSec = DEFAULT_EXPIRES_IN_SEC,
  cacheVersion?: string | number,
  transform?: StorageImageTransform | null,
): SignedStorageUrl {
  const path = normalizeObjectPath(bucket, objectPath);
  const cacheKey = path ? signedUrlCacheKey(bucket, path, transform, cacheVersion) : '';
  const [entry, setEntry] = useState(() => cachedEntry(cacheKey));
  const current = entry?.key === cacheKey ? entry : cachedEntry(cacheKey);

  useEffect(() => {
    if (!cacheKey) return;
    const cached = cachedEntry(cacheKey);
    if (cached) {
      setEntry((previous) =>
        previous?.key === cached.key && previous.uri === cached.uri ? previous : cached,
      );
      return;
    }
    let active = true;
    void resolveSignedUrlOnce(cacheKey, bucket, path, expiresInSec, transform).then((resolved) => {
      if (!active) return;
      if (resolved) cacheSignedUrl(cacheKey, resolved);
      setEntry({ key: cacheKey, uri: resolved?.url ?? null, failed: resolved == null });
    });
    return () => {
      active = false;
    };
  }, [cacheKey, bucket, path, expiresInSec, transform]);

  return {
    uri: current?.uri ?? null,
    loading: Boolean(cacheKey) && current == null,
    failed: current?.failed ?? false,
    cacheKey,
  };
}
