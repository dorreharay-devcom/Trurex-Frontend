import { useCallback, useState } from 'react';
import { USER_AVATARS_BUCKET } from '~/shared/config/app';
import { useSignedStorageUrl } from '~/shared/hooks/useSignedStorageUrl';

export type ShareCardAvatar = {
  uri: string | null;
  cacheKey: string;
  ready: boolean;
  onSettled: () => void;
};

export function useShareCardAvatar(
  avatarPath: string | null,
  cacheVersion?: number,
): ShareCardAvatar {
  const signed = useSignedStorageUrl(
    USER_AVATARS_BUCKET,
    avatarPath ?? '',
    undefined,
    cacheVersion,
  );
  const [settledUri, setSettledUri] = useState<string | null>(null);

  const onSettled = useCallback(() => setSettledUri(signed.uri), [signed.uri]);

  const ready = !avatarPath || signed.failed || (signed.uri != null && settledUri === signed.uri);

  return { uri: signed.uri, cacheKey: signed.cacheKey, ready, onSettled };
}
